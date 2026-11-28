import nodemailer from "nodemailer";
import {env} from '../config/env.js'
import { INotficitionProvider } from "./notification.interface.js";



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




 async send(to:string,subject:string,html:string):Promise<void> {
       
   await  this.transporter.sendMail({
    from:`"social-app"<${env.nodemailer.user}>`,
    to,
    subject,
    html
   })
}
}