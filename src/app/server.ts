import "reflect-metadata"
import '../lib/di/contanier'
import "../lib/db/connections"
import mongoose from "mongoose";
import { createApp } from "../app";
import http from 'node:http'
const app = createApp()
const server = http.createServer(app)
server.listen(9000,()=>
console.log("server run on port 9000"))

export async function shutDown(){
   await  mongoose.disconnect()
    server.close()
    process.exit(0)

}
process.on('SIGINT',shutDown)
process.on('SIGTERM',shutDown)

