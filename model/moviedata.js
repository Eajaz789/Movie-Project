const mongoose=require("mongoose")
let moviename=mongoose.Schema({
    Title:{
        type:"String"
    },
    Language:{
        type:"String"
    }
})

const moviedata=mongoose.model("Movie",moviename)

module.exports=moviedata