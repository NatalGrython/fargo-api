import { IConfig } from "../../interfaces/config/interface";
import dotenv from "dotenv";

export class EnvConfig implements IConfig {

    constructor() {
        dotenv.config();
    }

    getPort(): number {
        const port = process.env.PORT;

        if (!port) {
            throw new Error("PORT environment variable is not set");
        }

        return parseInt(port, 10);
    }

    getDatabaseUrl(): string {
        const dbUrl = process.env.DATABASE_URL;
        if (!dbUrl) {
            throw new Error("DATABASE_URL environment variable is not set");
        }
        return dbUrl;
    }
}