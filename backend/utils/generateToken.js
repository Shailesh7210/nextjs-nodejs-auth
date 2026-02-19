import jwt from "jsonwebtoken"
import UserRefreshTokenModel from "../model/userRefreshToken.js";


const generateTokens = async(user)=>{
     try {
        const payload = {id: user._id, roles: user.roles};
        //generating access token
        const accessTokenExp = Math.floor(Date.now()/1000)+100; //set expiration to 100 seconds from now

        const accessToken = jwt.sign(
            {...payload, exp: accessTokenExp},
            process.env.JWT_TOKEN_SECRET,
        );

        //generating refresh token
        const refreshTokenExp = Math.floor(Date.now()/1000)+ 60 * 60 * 24 * 7;  //this will expired in 7 days

        const refreshToken = jwt.sign({...payload, exp: refreshTokenExp},
            process.env.JWT_REFRESH_TOKEN,
        );

        // const userRefreshToken = await UserRefreshTokenModel.findOne({userId: user._id});
        // if(userRefreshToken) await userRefreshToken.remove();
        const userRefreshToken = await UserRefreshTokenModel.findOneAndDelete({userId: user._id});




        //save new refresh token
        await new UserRefreshTokenModel({userId: user._id, token: refreshToken}).save()

         return Promise.resolve({accessToken, refreshToken, accessTokenExp, refreshTokenExp})
     } catch (error) {
        return Promise.reject(error);
     }
}

export default generateTokens