const express=require("express")
const {Add_data,show_data,update_data,delete_data} = require("../controller/moviecontroller")

const U_router= express.Router()

U_router.post("/add",Add_data)
U_router.get("/show",show_data)
U_router.patch("/:id",update_data)
U_router.delete("/:id",delete_data)

module.exports=U_router