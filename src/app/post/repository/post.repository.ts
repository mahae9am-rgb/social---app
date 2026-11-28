import { abstractRepository } from "../../../lib/db/acbstract.repository";
import { IPost, postModel } from "../model/post.model";


class postRepository extends abstractRepository<IPost>{

    constructor(){
        super(postModel)
    }
}


//singleton
export default new postRepository()