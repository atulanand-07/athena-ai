import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.config.js"
import User from "../models/user.model.js"


export const login = async (req, res) => {
    const { token } = req.body ?? {}

    if (typeof token !== "string" || token.length === 0) {
        return res.status(400).json({ message: "A Firebase ID token is required." })
    }

    try {
        const auth = getAuth(app)
        const decoded = await auth.verifyIdToken(token)

        if (!decoded.uid) {
            return res.status(401).json({ message: "The Firebase ID token is invalid." })
        }

        const profile = {
            username: decoded.name ?? decoded.email?.split("@")[0] ?? "User",
            email: decoded.email ?? "",
            avatar: decoded.picture ?? ""
        }

        let user = await User.findOneAndUpdate(
            { firebaseUid: decoded.uid },
            { $set: profile },
            { new: true, runValidators: true }
        )

        if (!user) {
            // Reuse the empty document created by the earlier broken login flow.
            user = await User.findOneAndUpdate(
                {
                    firebaseUid: { $exists: false },
                    username: { $exists: false },
                    email: { $exists: false },
                    avatar: { $exists: false }
                },
                { $set: { firebaseUid: decoded.uid, ...profile } },
                { new: true, runValidators: true }
            )
        }

        if (!user) {
            user = await User.create({ firebaseUid: decoded.uid, ...profile })
        }

        const expiresIn = 7 * 24 * 60 * 60 * 1000
        const sessionCookie = await auth.createSessionCookie(token, { expiresIn })
        res.cookie("session", sessionCookie, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: expiresIn,
            path: "/"
        })

        return res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                avatar: user.avatar
            }
        })
    } catch (error) {
        if (error.code?.startsWith("auth/")) {
            return res.status(401).json({ message: "The Firebase ID token is invalid or expired." })
        }

        console.error("Login failed:", error.message)
        return res.status(500).json({ message: "Unable to complete login." })
    }
}
