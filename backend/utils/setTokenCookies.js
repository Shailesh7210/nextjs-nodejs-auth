

const setTokenCookies = (res, accessToken, refreshToken, newAccessTokenExp, newRefreshTokenExp) =>{
    
        const accessTokenMaxAge = (newAccessTokenExp - Math.floor(Date.now()/1000)) * 1000;
        const refreshTokenMaxAge = (newRefreshTokenExp - Math.floor(Date.now()/1000)) * 1000;

        //set Cookie for access token
        res.cookie('accessToken', accessToken,{
            hrrpOnly: true,
            secure: true,  //set to true if using HTTPS
            maxAge: accessTokenMaxAge,
        })

         //set Cookie for refresh token
        res.cookie('refreshToken', refreshToken,{
            hrrpOnly: true,
            secure: true,  //set to true if using HTTPS
            maxAge: refreshTokenMaxAge,
        })

}
export default setTokenCookies;