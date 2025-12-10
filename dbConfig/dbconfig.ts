import { error } from "console";
import mongoose from "mongoose";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URI!)

        const connection = mongoose.connection;

        connection.on('connected',() => {
            console.log("mognodb connected succesfully")
        })

        connection.on('error' , () => {
            console.log(`mongodb connetion error , plase make sure mongodb si running ${error}`)
            process.exit();
        })
    } catch (error) {
        console.log("something went wrong")
        console.log(error)
    }
}