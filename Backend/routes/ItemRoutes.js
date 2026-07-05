const express=require("express");
const router=express.Router();
const {CreateItem}=require("../Controllers/DigiShopController");
router.post("/create",CreateItem);
module.exports=router;