import { Sequelize } from "sequelize";
import dotenv from 'dotenv';
dotenv.config();

export const sequelize = new Sequelize(process.env.DB_URL, {
    host: "localhost",
    dialect: 'postgres',
    logging: false
});

export const connectDB = async() => {
    try {
        await sequelize.authenticate();
        console.log('Database Connected');
        await sequelize.sync({alter: true});
        console.log(`Models Synchronized`);
    } catch (error) {
        console.error(`Error connecting with database ${error}`);
        return null;
    }
};