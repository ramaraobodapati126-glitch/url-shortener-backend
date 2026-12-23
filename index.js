const express=require("express");
require("dotenv/config")

const userRoutes =require("./routes/user.routes");
const app=express();
const{authmiddle}=require("../URL SHORTNER/middlewares/auth.middleware")
const urlRoutes=require("../URL SHORTNER/routes/url.routes");
const PORT=process.env.PORT?? 8000;
app.use(express.json());
app.use(authmiddle);

app.get("/", (req, res) => {
    return res.json({
        status: "success"
    });
});


app.use('/user',userRoutes);

app.use(urlRoutes);


app.listen(PORT,()=>{
    console.log(`The server is running of PORT ${PORT}`);

})