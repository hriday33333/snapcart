
 const mongodbUrl=process.env.MONGODB_URL

 if(!mongodbUrl){
    throw new Error("MONGODB_URL is not defined in environment variables")
 }
let cache=global.mongoose
if(!cache){
    cache=global.mongoose=cache={conn:null,promise:null}

}
const dbConnect=async()=>{
    if(cache.conn){
        return cache.conn
    }
    
  }
