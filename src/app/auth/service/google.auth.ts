import { OAuth2Client } from "google-auth-library";
import {env} from '../../../lib/config/env'
const client = new OAuth2Client(env.google?.clientId)

export async function verifyGoogleToken(idToken:string) {
    const ticket = await client.verifyIdToken({
        idToken,
        audience:env.google?.clientId,
    })
    return ticket.getPayload()
}