const express= require ("express");
 const app = express();

 app.use((req,res)=>{
    res.send("heloo from server")
 })

 app.listen(3000,()=>{
    console.log("server is started on port number 3000")})