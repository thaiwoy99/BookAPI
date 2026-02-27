const mongoose = require ('mongoose')
const ConnectToDb = async ()=>{

    try{
        await mongoose.connect('mongodb+srv://abesintaiwo409_db_user:yJkdroSvheYeMEy5@cluster0.hhktvwl.mongodb.net/')
        console.log('mongodb connection successful')
    }
    
    catch(error){
        console.error('mongodb connection failed', error)

    }

}
module.exports = ConnectToDb