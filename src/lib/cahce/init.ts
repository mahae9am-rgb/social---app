import { env } from "../config/env";
import {RedisCacheProvider} from '../../app/pkg/cache/redis'

export const cacheProvider = new RedisCacheProvider({
host:env.redis.host,
port:env.redis.port,
password:env.redis.password
})

export default {cacheProvider}