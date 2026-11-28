import mongoose = require("mongoose");
import {env} from '../config/env'

mongoose.connect(env.db.url)
.then(()=>console.log('mongo connected'))
.catch(err=>console.log('mongo error',err.message))

