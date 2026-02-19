import jwt from "jsonwebtoken"
import UserRefreshTokenModel from "../model/userRefreshToken.js"


const verifyRereshToken = async (refreshToken)=>{
    try {
        const privetKey = process.env.JWT_REFRESH_TOKEN;

        //find refresh token in document
        const userRefreshToken = await UserRefreshTokenModel.findOne({token: refreshToken});
        if(!userRefreshToken){
            throw{error: true, message: "Invalid refresh token"};
        }

        return {
            tokenDetails,
            error:false,
            message: "valid refresh token"
        };
        const tokenDetails = jwt.verify(refreshToken, privetKey)
    } catch (error) {
        throw{error: true, message: "Invalid refresh token"}
    }
}

export default verifyRefreshToken