import { ObjectId } from "mongodb";
import { getDB } from "./db/db";
import { TRAINER_COLLECTION } from "./utils";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const SECRET = process.env.SUPER_SECRET;

export const signToken = (userID: string) => {
    if(!SECRET) throw Error("No tienes el secreto para crear el token");
    return jwt.sign({ userID }, SECRET, { expiresIn: "1h"});
};

export const verifyToken = (token: string) => {
    try {
        if(!SECRET) throw Error("No tienes el secreto para verificar el token");
        return jwt.verify(token, SECRET) as { userID: string};
    } catch (error) {
        return null;
    }
};

export const getUserFromToken = async (token: string) => {
    const payload = verifyToken(token);
    if(!payload) return null;
    const db = getDB();
    return await db.collection(TRAINER_COLLECTION).findOne({_id: new ObjectId(payload.userID)});
};