import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import User from "../models/user.model.js"
import { createConnection } from "mongoose"
import redis from "../../../shared/redis/redis.js"

export const login = async (req, res) => {
    try {
        const { token } = req.body
        const decoded = await getAuth(app).verifyIdToken(token)
        let user = await User.findOne({
            firebaseUid: decoded.uid
        })

        if (!user) {
            user = await User.create({
                firebaseUid: decoded.uid,
                name: decoded.name,
                email: decoded.email,
                avatar: decoded.picture
            })
        }

        const sessionId = crypto.randomUUID()
        await redis.set(`user-session-${user?._id}`,
            sessionId
            , "EX", 7 * 24 * 60 * 60)
        await redis.set(`session-${sessionId}`, JSON.stringify({
            userId: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            // [PHASE 2 - BILLING] plan: user.plan,
            // [PHASE 2 - BILLING] credits: user.credits,
            // [PHASE 2 - BILLING] totalCredits: user.totalCredits,
            // [PHASE 2 - BILLING] planExpiresAt: user.planExpiresAt
        }), "EX", 7 * 24 * 60 * 60)




        res.cookie("session", sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({ message: `login error ${error}` })
    }
}


export const logOut = async (req, res) => {
    try {
        const sessionId = req.cookies?.session
        await redis.del(`session-${sessionId}`)

        res.clearCookie("session")
        return res.status(200).json({ message: "logout successfully" })
    } catch (error) {
        return res.status(500).json({ message: `logout error ${error}` })
    }
}


// [PHASE 2 - BILLING] export const updateUserPayment = async (req, res) => {
// [PHASE 2 - BILLING]     try {
// [PHASE 2 - BILLING]         const { plan, credits, userId } = req.body
// [PHASE 2 - BILLING]         const user = await User.findById(userId)
// [PHASE 2 - BILLING]         if (!user) {
// [PHASE 2 - BILLING]             return res.status(404).json({ message: "User not found" })
// [PHASE 2 - BILLING]         }
// [PHASE 2 - BILLING]         user.plan = plan
// [PHASE 2 - BILLING]         user.credits += credits
// [PHASE 2 - BILLING]         user.totalCredits += credits
// [PHASE 2 - BILLING]         user.planExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
// [PHASE 2 - BILLING]         await user.save()
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         const sessionId = await redis.get(`user-session-${user?._id}`)
// [PHASE 2 - BILLING]         console.log("sessionId", sessionId)
// [PHASE 2 - BILLING]         await redis.set(`session-${sessionId}`, JSON.stringify({
// [PHASE 2 - BILLING]             userId: user._id,
// [PHASE 2 - BILLING]             name: user.name,
// [PHASE 2 - BILLING]             email: user.email,
// [PHASE 2 - BILLING]             avatar: user.avatar,
// [PHASE 2 - BILLING]             plan: user.plan,
// [PHASE 2 - BILLING]             credits: user.credits,
// [PHASE 2 - BILLING]             totalCredits: user.totalCredits,
// [PHASE 2 - BILLING]             planExpiresAt: user.planExpiresAt
// [PHASE 2 - BILLING]         }), "EX", 7 * 24 * 60 * 60)
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         return res.status(200).json({ success: true })
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]     } catch (error) {
// [PHASE 2 - BILLING]         return res.status(500).json({ message: `update user payment error ${error}` })
// [PHASE 2 - BILLING]     }
// [PHASE 2 - BILLING] }
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING] export const deductCredits = async (req, res) => {
// [PHASE 2 - BILLING]     try {
// [PHASE 2 - BILLING]         const { userId, agent } = req.body
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         const COST = {
// [PHASE 2 - BILLING]             chat: 1,
// [PHASE 2 - BILLING]             search: 5,
// [PHASE 2 - BILLING]             coding: 10,
// [PHASE 2 - BILLING]             pdf: 10,
// [PHASE 2 - BILLING]             ppt: 10,
// [PHASE 2 - BILLING]             vision: 10
// [PHASE 2 - BILLING]         };
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         const user=await User.findById(userId)
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         if(!user){
// [PHASE 2 - BILLING]             return res.status(400).json({message:"user not found"})
// [PHASE 2 - BILLING]         }
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         const requiredCredits=COST[agent] || 1
// [PHASE 2 - BILLING]         if(user.credits<requiredCredits){
// [PHASE 2 - BILLING]             return res.status(400).json({message:"Not enough credits."})
// [PHASE 2 - BILLING]         }
// [PHASE 2 - BILLING]         user.credits-=requiredCredits
// [PHASE 2 - BILLING]         await user.save()
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         const sessionId = await redis.get(`user-session-${user?._id}`)
// [PHASE 2 - BILLING]         console.log("sessionId", sessionId)
// [PHASE 2 - BILLING]         await redis.set(`session-${sessionId}`, JSON.stringify({
// [PHASE 2 - BILLING]             userId: user._id,
// [PHASE 2 - BILLING]             name: user.name,
// [PHASE 2 - BILLING]             email: user.email,
// [PHASE 2 - BILLING]             avatar: user.avatar,
// [PHASE 2 - BILLING]             plan: user.plan,
// [PHASE 2 - BILLING]             credits: user.credits,
// [PHASE 2 - BILLING]             totalCredits: user.totalCredits,
// [PHASE 2 - BILLING]             planExpiresAt: user.planExpiresAt
// [PHASE 2 - BILLING]         }), "EX", 7 * 24 * 60 * 60)
// [PHASE 2 - BILLING]
// [PHASE 2 - BILLING]         return res.status(200).json({ success: true ,credits:user.credits})
// [PHASE 2 - BILLING]     } catch (error) {
// [PHASE 2 - BILLING]         return res.status(500).json({ message: `deduct credits error ${error}` })
// [PHASE 2 - BILLING]     }
// [PHASE 2 - BILLING] }