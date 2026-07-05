const express=require("express");
const cors=require("cors");
const ConnectDB=require("./Config/db");
const app=express();
const PORT=3000;
ConnectDB();
app.use(cors());
app.use(express.json());
const ItemRoutes=require("./routes/ItemRoutes");
app.use("/Item",ItemRoutes);
app.get("/",(req,res)=>{
    res.send("Welcome to Digi Shop!!!");
})
app.listen(PORT,()=>{
    console.log(`App is litening on ${PORT}`)
});
