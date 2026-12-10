import dotenv from 'dotenv';
dotenv.config();

console.log(process.env.DB_HOST);
export const dbConfiguration = {
    host :process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    port:Number(process.env.DB_PORT)
};