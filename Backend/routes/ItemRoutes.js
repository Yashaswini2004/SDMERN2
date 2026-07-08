const express=require("express");
const router=express.Router();
const {CreateItem,GetItems}=require("../Controllers/DigiShopController");
router.post("/create",CreateItem);
router.get("/all",GetItems);
module.exports=router;