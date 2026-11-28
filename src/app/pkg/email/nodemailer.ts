import nodemailer, { Transporter } from "nodemailer";
import {MailProvider} from'./mail.interface.js'
export interface INodeMailerConfig{
    host:string,
    port:number,
    user:string,
    pass:string,
    fromEmail:string
}
export class NodemailerProvider implements MailProvider{
    private client:Transporter
    private readonly fromEmail:string

    constructor(config:INodeMailerConfig){
        this.client =nodemailer.createTransport({
            host:config.host,
            port:config.port,
            secure:false,
            auth:{
                user:config.user,
                pass:config.pass
            }

        })
        this.fromEmail = config.fromEmail
    }

  async sendEmail(email:string,subject:string,html:string):Promise<void> {
        await this.client.sendMail({
    from:`"social_app"<${this.fromEmail}>`,
    to:email,
    subject,
    html

       })
 }
}