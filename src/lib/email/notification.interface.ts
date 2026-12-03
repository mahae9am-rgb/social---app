export interface INotficitionProvider{
    sendEmail(to:string,title:string,body:string):Promise<void>
}