import { DeleteResult, HydratedDocument, model, Model ,QueryFilter,QueryOptions,Types } from "mongoose";
import { userDocument } from "../../app/user/model/user.model";

 export abstract class abstractRepository<T>{
   protected constructor(private readonly model:Model<T>)
    {}

    async create(data:Partial<T>):Promise<HydratedDocument<T>>{
        return this.model.create(data)

    }

    async update(filter:QueryFilter<T>,newData:QueryFilter<T>,options?:QueryOptions<T>):Promise<HydratedDocument<T>|null>{
       return this.model.findOneAndUpdate(filter,newData,options)
    }

    async delete(filter:QueryFilter<T>):Promise<DeleteResult>{
       return this.model.deleteOne(filter)
    }

    async getOne(filter:QueryFilter<T>):Promise<HydratedDocument<T> | null>{
      return this.model.findOne(filter)
    }
}
