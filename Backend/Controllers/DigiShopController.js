const Items=require("../Models/ItemsModel")
const CreateItem=async(req,res)=>{
    try{
      const item=await Items.create(req.body);
      res.status(201).json({
        message:"Item created successfully"
      });
    }
    catch(err){
       res.status(500).json({
        message:err.message
       });
    }
}
module.exports={CreateItem};