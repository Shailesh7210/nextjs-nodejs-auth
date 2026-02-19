import UserModel from "../model/user.js";
import bcrypt from "bcrypt";
import generateTokens from "../utils/generateToken.js";
import setTokenCookies from "../utils/setTokenCookies.js";

class UserCOntroller {
  //user registration

  static userRegistration = async (req, res) => {
    try {
      const { name, email, password, password_confirmation } = req.body;

      //check all required fields are provided
      if (!name || !email || !password || !password_confirmation) {
        return res
          .status(400)
          .json({ status: "failed", message: "All field are required" });
      }
      //check password and confirm password are same
      if (password !== password_confirmation) {
        return res
          .staus(400)
          .json({
            status: "failed",
            message: "Password and Confirm password must be same",
          });
      }

      //check email already exist or not
      const exitingUser = await UserModel.findOne({ email });
      if (exitingUser) {
        return res
          .status(400)
          .json({ status: "failed", message: "Email alredy exist" });
      }

      const salt = await bcrypt.genSalt(Number(process.env.SALT));
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = await new UserModel({
        name,
        email,
        password: hashedPassword,
      }).save();

      res
        .status(201)
        .json({
          status: "Success",
          message: " Registration Success",
          user: { id: newUser._id, email: newUser.email },
        });
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({
          status: "failed",
          message: "Unable to Register, Please try again later",
        });
    }
  };
  //user email verification

  // USER LOGIN
  static userLogin = async (req, res) => {
    try {
      const { email, password } = req.body;

      // check if email and password provided
      if (!email || !password) {
        return res.status(400).json({
          status: "failed",
          message: "Email and password required",
        });
      }

      // find user
      const user = await UserModel.findOne({ email });

      if (!user) {
        return res.status(400).json({
          status: "failed",
          message: "Credentials do not match",
        });
      }

      // check if verified
      if (!user.is_verified) {
        return res.status(403).json({
          status: "failed",
          message: "User is not verified",
        });
      }

      // compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          status: "failed",
          message: "Credentials do not match",
        });
      }

      // generate tokens
      const { accessToken, refreshToken, accessTokenExp, refreshTokenExp } =
        await generateTokens(user);

      // set cookies
      setTokenCookies(
        res,
        accessToken,
        refreshToken,
        accessTokenExp,
        refreshTokenExp,
      );

      // success response
      return res.status(200).json({
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.roles?.[0],
        },
        status: "success",
        message: "Login successful",
        access_token: accessToken,
        refresh_token: refreshToken,
        access_token_exp: accessTokenExp,
        is_auth: true,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        status: "failed",
        message: "Unable to login, please try again later",
      });
    }
  };

  //GET NEW ACCESS TOKEN OR REFRESH TOKEN
  static getNewAccessToken = async (req, res) => {
    try {
      //get new access token using refresh token

      setTokenCookies(
        res,
        accessToken,
        refreshToken,
        newAccessTokenExp,
        newRefreshTokenExp,
      );
      //set new token to cookies
    } catch (error) {
      return res.status(500).json({
        status: "failed",
        message: "Unable to generate new token, please try again later",
      });
    }
  };

  //CHANGE PASSWORD

  // PROFILE OR LOGGED IN USER

  //SEND PASSWORD AND RESET EMAIL

  //LOGOUT
}

export default UserCOntroller;
