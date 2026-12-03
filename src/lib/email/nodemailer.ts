import nodemailer from "nodemailer";
import {env} from '../config/env.js'
import { INotficitionProvider } from "./notification.interface.js";
import fs from "fs";
import { FirebaseProvider } from "../email/firebase.js";

export class NodemailerProvider implements INotficitionProvider{
    private transporter
    constructor(){
        this.transporter=nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            auth:{
                user:env.nodemailer.user,
                pass:env.nodemailer.password
            }
        })
    }




 async sendEmail(to:string,subject:string,html:string):Promise<void> {
       
   await  this.transporter.sendMail({
    from:`"social-app"<${env.nodemailer.user}>`,
    to,
    subject,
    html
   })
}
}

const firebaseConfig = JSON.parse(
  fs.readFileSync("./firebase-service-account.json", "utf-8"))
  export const firebaseProvider = new FirebaseProvider(firebaseConfig)
