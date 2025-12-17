import { ObjectId } from "mongodb";
import { getDB } from "../db/db";
import { CLOTHING_COLLECTION } from "../utils";

export const getRopa = async (page?: number, size?: number) => {
    const db = getDB();
    page = page || 1;
    size = size || 10;
    return await db.collection(CLOTHING_COLLECTION).find().skip((page - 1) * size).limit(size).toArray();
};

export const getRopaPorID = async (id: string) => {
    const db = getDB();
    return await db.collection(CLOTHING_COLLECTION).findOne({_id: new ObjectId(id)});
};

export const getRopaFromIDs = async (ids: Array<string>) => {
    const db = getDB();
    const idsParaMongo = ids.map(x=>new ObjectId(x));
    return await db.collection(CLOTHING_COLLECTION).find({_id: {$in: idsParaMongo}}).toArray();
};

export const createRopa = async (name: string, size: string, color: string, price: number) => {
    const db = getDB();
    const newClothing = await db.collection(CLOTHING_COLLECTION).insertOne({
        name,
        size,
        color,
        price
    });
    return await getRopaPorID(newClothing.insertedId.toString());
};

