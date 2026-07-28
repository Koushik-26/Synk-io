import jwt from "jsonwebtoken";


export const generateToken = (userId, res) =>{
    const token = jwt.sign({userId},process.env.JWT_SECRET,{
        expiresIn: "7d",
    });

    res.cookie("jwt",token,{
        maxAge: 7*24*60*60*1000, // 7 days in milliseconds
        httpOnly:true, // prevents XSS attacks by restricting access to the cookie from client-side scripts
        sameSite:"strict", // helps prevent CSRF attacks by ensuring the cookie is only sent in requests originating from the same site
        secure: process.env.NODE_ENV === "production" ? false : true, // ensures the cookie is only sent over HTTPS in production
    });

    return token;
}