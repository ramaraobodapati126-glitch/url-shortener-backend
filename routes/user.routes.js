const express=require("express");
const router=express.Router();
const jwt = require("jsonwebtoken");
const{jwttoken}=require("../utils/jwttoken.js");
const {db}=require("../db/index.js");
const{userTable, urlstable}=require("../models/schema.js");
const{hashpasswordwithsalt}=require("../utils/hash.js");
const{eq,and}=require("drizzle-orm");
const{signupzod,loginzod}=require("../validation/request.validation.js");
const{getuserByemail,insertValues}=require("../services/user.services.js");
const { error } = require("node:console");
const { ensureAuth } = require("../middlewares/auth.middleware.js");
router.post("/signup",async(req,res)=>{
const validationResult=await signupzod.safeParseAsync(req.body);
if(validationResult.error){
    return res.status(400).json({error:validationResult.error.format()});
}

const{firstname,lastname,email,password}=validationResult.data;

const existingemail=await getuserByemail(email);

if(existingemail){
    return res.status(400).json({error:"User with this email is already existed:"});
}
const{salt,password:hashedpassword}=hashpasswordwithsalt(password);

const [user]=await insertValues({firstname,lastname,email,password:hashedpassword,salt,});
return res.status(201).json({id:user.id});

})
router.post("/login",async(req,res)=>{

const validationLogin=await loginzod.safeParseAsync(req.body);
if(validationLogin.error){
return res.status(400).json({error:validationLogin.error.format()});
}
const{email,password}=validationLogin.data;

const user=await getuserByemail(email);
if(!user){
    return res.status(400).json({error:`User with${email} not existed:`});
}

const{password:hashedpassword}=hashpasswordwithsalt(password,user.salt);

if(user.password!=hashedpassword){
    return res.status(400).json({error:"Hey u entered wrong password:"});
}


const token=await jwttoken({id:user.id});
return res.status(200).json({token:token});

})

router.delete('/:id', ensureAuth, async (req, res) => {

    const id = req.params.id;

    const result = await db.delete(urlstable)
        .where(and(
            eq(urlstable.id, id),
            eq(urlstable.userId, req.user.id)
        ))
        .returning({ id: urlstable.id });

    if (result.length === 0) {
        return res.status(404).json({
            error: "URL not found or you are not authorized to delete it"
        });
    }

    return res.status(200).json({
        deleted: true
    });
});
module.exports=router;

