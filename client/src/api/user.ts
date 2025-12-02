import type { userProps } from "../types/user";
import { api } from "./api";

export async function createUser(user: userProps) {
    const res = await api.post("/createuser", user)
    return res.data
}

export async function validateUsernane(userUsername: string) {
    const res = await api.post("/validateusername", {username: userUsername})
    return res.data
}

export async function validateEmail(userEmail: string) {
    const res = await api.post("/validateemail", {email: userEmail})
    return res.data
}