const jwt = require("jsonwebtoken");
const{jwtzod}=require("../validation/request.validation.js");
const { error } = require("node:console");
async function jwttoken(payload){


const validationjwtzod=await jwtzod.safeParseAsync(payload);
if(validationjwtzod.error){
   throw new Error(validationjwtzod.error.message);
}
const token=jwt.sign(payload,process.env.JWT_SECRET);

return token;



}

async function verifytoken(token){
try{
const payload = jwt.verify(token, process.env.JWT_SECRET);
return payload;
}catch(e){
    console.log("JWT ERROR:", e.message);
return null;

}







}
module.exports={jwttoken,verifytoken};
