import { container } from "tsyringe"
import {Request,Response,NextFunction} from 'express'
import { ICacheProvider } from "../../app/pkg/cache/cache.interface"
import { TOKENS } from "../di/token"




const cacheProvider = container.resolve<ICacheProvider>(TOKENS.cacheProvider)

export function withCache(ttl=3600) {

   return  async(req:Request,res:Response,next:NextFunction)=>{
        let key = `${req.method}:${req.originalUrl}`
        const cached = await cacheProvider.get(key)
        if(cached){
            res.setHeader('X-Cache','HTI')
           return res.json(JSON.parse(cached))}
    

    const orginalJson = res.json.bind(res)
    res.json(( body:unknown)=>{
        
    cacheProvider.set(key,JSON.stringify(body),ttl)
    res.setHeader('X-Cache','MISS')
    return orginalJson(body)

 } )
        next()

   }}
export default {withCache}