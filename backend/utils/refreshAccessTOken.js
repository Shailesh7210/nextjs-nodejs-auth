import UserModel from "../model/user.js";
import UserRefreshTokenModel from "../model/userRefreshToken.js";
import verifyRereshToken from "./verifyRefreshToken.js"


const refreshAccessToken = async (req,res)=>{
    try {
        const oldRefreshTOken = req.cookie.refreshToken;
        //verify the refresh token is valid or not
       const {tokenDetails, error} = await verifyRereshToken(oldRefreshTOken)

       if(error){
        return res.status(500).json({
        status: "failed",
        message: "Invalid refresh token",
      });
       }

       const user = await UserModel.findById(tokenDetails._id)

       const userRefreshToken = await UserRefreshTokenModel.findOne({userId: tokenDetails._id})
    } catch (error) {
        return res.status(500).json({
        status: "failed",
        message: "Inernal server error",
      });
    }
}