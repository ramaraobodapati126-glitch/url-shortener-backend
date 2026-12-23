const {db}=require("../db/index.js");
const{userTable}=require("../models/schema.js");
const{eq}=require("drizzle-orm");
 async function getuserByemail(email) {


const [existingemail]=await db.select({
id:userTable.id,
firstname:userTable.firstname,
lastname:userTable.lastname,
email:userTable.email,
password:userTable.password,
salt:userTable.salt,
}
).from(userTable).where(eq(userTable.email,email));
return existingemail;
    
}
async function insertValues({firstname,lastname,email,password,salt,}){


    const user=await db.insert(userTable).values({
firstname,
lastname,
email,
password,
salt,
}).returning({
    id:userTable.id,
})
return user;


}
module.exports = { getuserByemail, insertValues };