import { getDB } from "../db/db";
import bcrypt from "bcryptjs";
import { TRAINER_COLLECTION } from "../utils";

export const createUser = async (name: string, password: string) => {
    const db = getDB();
    const existe = await db.collection(TRAINER_COLLECTION).findOne({name});
    if(existe) return null;
    const passwordEncriptada = await bcrypt.hash(password, 10);
    const result = await db.collection(TRAINER_COLLECTION).insertOne({
        name,
        password: passwordEncriptada,
        pokemon: []
    });
    return result.insertedId.toString();
};

export const validateUser = async (name: string, password: string) => {
    const db = getDB();
    const user = await db.collection(TRAINER_COLLECTION).findOne({name});
    if(!user) return null;
    const passwordComparada = await bcrypt.compare(password, user.password);
    if(!passwordComparada) return null;
    return user._id;
};