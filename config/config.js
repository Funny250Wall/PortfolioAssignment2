import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'
dotenv.config({
    path: fileURLToPath(new URL('../.env', import.meta.url))
})

const config = {
    env: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
    jwtSecret: process.env.JWT_SECRET || "BIGSECRET!",
    mongoUri: process.env.MONGODB_URI || "mongodb+srv://sgyoung1025_db_user:ReedRichards1610@cluster0.8ssmrez.mongodb.net/"
}

export default config