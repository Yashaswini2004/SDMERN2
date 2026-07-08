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
const GetItems=async(req,res)=>{
  try{
    const items=await Items.find(); 
    res.status(200).json(items);
  }
  catch(err)
  {
    res.status(500).json({message:err.message});
  }
};
module.exports={CreateItem,GetItems};