import {Pool} from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
});

const connectDB = async () => {
    try {
        const client = await pool.connect();
        console.log("connected to database successfully");
        client.release();
    } catch(error) {
        console.error("Error connecting to database:", error);
    }
};

export default connectDB;