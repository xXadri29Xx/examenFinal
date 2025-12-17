import { Db, MongoClient } from "mongodb";
import { dbName } from "../utils";
import dotenv from "dotenv";

dotenv.config();

let client: MongoClient;
let db: Db;

export const connectToMongo = async () => {
    try {
        const mongoUrl = process.env.MONGO_URL;
        if(!mongoUrl) throw new Error("No tienes la url de mongo");
        client = new MongoClient(mongoUrl);
        await client.connect();
        db = client.db(dbName);
        console.log("Estas conectado a mongo");
    } catch (err) {
        console.log("Error de mongo: ", err);
    }
};

export const getDB = ():Db => db;