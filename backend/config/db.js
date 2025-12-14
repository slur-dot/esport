import mongoose from "mongoose"

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI
    const dbName = process.env.MONGODB_DB_NAME || 'esports-platform'
    const conn = await mongoose.connect(mongoUri, { dbName })
    console.log(`MongoDB Connected: ${conn.connection.host}/${dbName}`)
  } catch (error) {
    console.error(`Error: ${error.message}`)
    process.exit(1)
  }
}