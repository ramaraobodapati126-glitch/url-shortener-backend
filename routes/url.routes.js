 const express=require("express");
 const router=express.Router();
 const{ensureAuth}=require("../middlewares/auth.middleware");
 const { eq } = require("drizzle-orm");
 const{db}=require("../db/index");
 const{urlstable}=require("../models/schema");
 const{urlzod}=require("../validation/request.validation");
const { nanoid } = require("nanoid");





 router.post('/shorten',ensureAuth,async(req,res)=>{

const validationdata=await urlzod.safeParseAsync(req.body);
if(validationdata.error){
    return res.status(400).json({error:validationdata.error});
}

const { url, shortcode: code } = validationdata.data;
const shortcode = code ?? nanoid(6);

const [result]=await db.insert(urlstable).values({
    shortcode,
targetURL:url,
userId:req.user.id,
}).returning({
id:urlstable.id,
shortcode:urlstable.shortcode,
targetURL:urlstable.targetURL,

})

return res.status(200).json({id:result.id,shortcode:result.shortcode,targetURL:result.targetURL});

 })

 router.get('/:shortcode',async(req,res)=>{
    const code=req.params.shortcode;
const [result]=await db.select({targetURL:urlstable.targetURL}).from(urlstable).where(eq(urlstable.shortcode,code));
if(!result){
    return res.status(400).json({error:"Hey Invalid Url:"});
}
return res.redirect(result.targetURL);







 })
router.get("/codes", ensureAuth, async (req, res) => {

const codes=await db.select().from(urlstable).where(eq(urlstable.userId,req.user.id));

return res.status(200).json({codes});



})

 module.exports=router;