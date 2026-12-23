const{z}=require("zod");
const signupzod=z.object({
    firstname:z.string(),
    lastname:z.string().optional(), 
    email:z.string().email(),
   password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),

})

const loginzod=z.object({
email:z.string(),
password: z.string(),

})

const jwtzod=z.object({
id:z.string(),

})
const urlzod=z.object({
    url:z.string().url(),
    shortcode:z.string().optional(),
})

module.exports={signupzod,loginzod,jwtzod,urlzod};