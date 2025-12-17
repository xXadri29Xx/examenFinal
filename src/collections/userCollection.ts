import { ObjectId } from "mongodb";
import { getDB } from "../db/db";
import { USER_COLLECTION } from "../utils";
import { getRopaPorID } from "./clothingCollection";
import bcrypt from "bcryptjs";

export const createUser = async (email: string, password: string) => {
    const db = getDB();
    const passwordEncriptada = await bcrypt.hash(password, 10);
    const result = await db.collection(USER_COLLECTION).insertOne({
        email,
        password: passwordEncriptada,
        clothes: []
    });
    return result.insertedId.toString();
};

export const validateUser = async (email: string, password: string) => {
    const db = getDB();
    const user = await db.collection(USER_COLLECTION).findOne({email});
    if(!user) return null;
    const passwordComparada = await bcrypt.compare(password, user.password);
    if(!passwordComparada) return null;
    return user;
};

export const buyRopa = async (idRopa: string, userId: string) => {
    const db = getDB();
    const comprarRopa = await getRopaPorID(idRopa);
    if(!comprarRopa) return new Error("No existe esa ropa");
    await db.collection(USER_COLLECTION).updateOne({_id: new ObjectId(userId)}, {$addToSet: {clothes: idRopa}});
    return await db.collection(USER_COLLECTION).findOne({_id: new ObjectId(userId)});
};