// const jwt = require("jsonwebtoken");


// module.exports = (req,res,next)=>{
//     const token = req.headers.authorization?.split(" ")[1];

//     if(!token){
//         return res.status(401).json({
//             success:false,
//             message:"No token"
//         });
//     }

//     try{
//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         );

//         req.user = decoded;
//         next();
//     }catch(err){
//         return res.status(401).json({
//             success:false,
//             message:"Invalid token"
//         });
//     }
// };




const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "No authorization header"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("DECODED TOKEN:", decoded);

        req.user = decoded;   // 🔥 THIS IS CRITICAL
        next();

    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};