
const { verifytoken } = require("../utils/jwttoken");

const authmiddle = async (req, res, next) => {

    const header = req.headers["authorization"];

    if (!header) {
        return next();
    }

    if (!header.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Authorization must start with Bearer"
        });
    }

    const token = header.split(" ")[1];

    try {
        const payload = await verifytoken(token);
     

        req.user = payload;

        return next();

    } catch (error) {
           
        return res.status(401).json({
            error: "Invalid or expired token"
        });
    }
};

const ensureAuth = (req, res, next) => {

    if (!req.user || !req.user.id) {
        return res.status(401).json({
            error: "Unauthorized. Please login first."
        });
    }

    return next();
};

module.exports = { authmiddle, ensureAuth };
