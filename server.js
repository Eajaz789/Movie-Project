const express=require("express")
const db= require("./config/db")
const user=require("./model/moviedata")
const U_router=require("./Route/movieRoute")

const app= express()

app.use(express.json())
app.use("/user",U_router)

app.listen(5353,()=>{
    console.log("Server Listen");
})