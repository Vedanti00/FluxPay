import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try{
        token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // eg: gives { userId: 123, iat: 1700000000, exp: 1700003600 }
        
        // this req.user can be used in any controller to get the user details of the logged in user
        req.user = await User.findById(decoded.id).select("-password");
        next();
    }catch(error){
        res.status(401).json({
            message: "Not authorized, token failed",
        })
    }
  }

  if(!token){
    res.status(401).json({
        message: "Not authorized, no token",
    })
  }
};

export default protect;
