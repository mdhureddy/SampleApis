const registerModel=require('./user.schema');
const Response=require('../../Response/response')
const bcrypt=require('bcrypt')
const jwt = require("jsonwebtoken");
const config=require('config');
const userValidation=require('./user.validation');
const sendOtpEmail=require('../sendGridEmail/sandgrid.service');

const {saveOtp,verifyOtp}=require('../sendGridEmail/verifyOtp')
class UserService{
    async userRegister(req,res){
        try {
            const { name, email, password, username } = req.body;
            const { error } = userValidation.createUserVali(req?.body);
            if (error) return res.send(Response.FailResp(error.message,'Validation Failed'));
            let user = await registerModel.findOne({ $or: [{ email }, { username }] });
                if (user) {
                    if (user.email === email)   return res.send(Response.validationFailResp(`User email ${user.email} already exist`,`User email ${user.email} already exist`));
                    if (user.username === username)  return res.send(Response.validationFailResp(`Username ${user.username} already exists`,`Username ${user.username} already exists`));
                }
                const hashedPassword = await bcrypt.hash(password, 10);
                user= new registerModel({
                    name,
                    email,
                    password: hashedPassword,
                    username,
                    loginType: "email",
                    isPasswordSet: true
                });
                await user.save();
            res.send(Response.SuccessResp(`User registered successfully`,user))
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }

    async userLogin(req,res){
        try {
            
            const {identifier,password}=req.body;
            if (!identifier || !password) return res.send(Response.FailResp("Missing credentials", "Identifier and password are required."));
            let user;
            if (identifier.includes("@")) {
                user = await registerModel.findOne({ email: identifier });
                if (!user) return res.send(Response.FailResp("Invalid details", "Email is invalid"));
            } else{
                user = await registerModel.findOne({ username: identifier });
                if (!user) return res.send(Response.FailResp("Invalid details", "Username is invalid"));
            }
          
            const hashpassword = await bcrypt.compare(password, user.password);
            if (!hashpassword) return res.send(Response.FailResp('Invalid details',"Invalid Password"));
            const jwtToken = jwt.sign({ userDetails: user },config.get("SECRET_KEY"),{ expiresIn: "1d" });
            res.send(Response.SocialMediaResp('User Login Successfully',jwtToken,user));
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }

    async fetchUserDetails(req,res){
        try {
            const result = req.verified;
             const { id } = req.params;  
            const isUserExist = await registerModel.findById(id);
            //checking user exists or not
            if (!isUserExist) return res.send(Response.FailResp(`User not exist.`));
            res.send(Response.SuccessResp(`success`, { userData: isUserExist }));
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }

    }

    async deleteUserDetails(req,res){
        try {
            const result = req.verified;
            const { id } = req.body; 
            if (!id) return res.send(Response.FailResp("User ID is required", "Validation Failed"));
            const deletedUser = await registerModel.findByIdAndDelete(id);
            if (!deletedUser) return res.send(Response.FailResp("User not found", "Invalid User ID"));
        
            res.send(Response.SuccessResp("User deleted successfully."))
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }
    async userForgetPasword(req,res){
        try {
            const {email}=req.body;
             // 1. Check if user exists
            const user = await registerModel.findOne({ email });
            if (!user) return res.send(Response.FailResp("User not register.","Invalid user"));
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            // 3. Save OTP in memory for 30 sec
            saveOtp(email, otp);
            await sendOtpEmail(email, otp);
            res.send(Response.SuccessResp("OTP sent to your email (valid 30 sec)","Expire after 30sec."));
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error));
        }
    }
    async  verifyOtpAndSetPassword(req, res) {
        try {
            const { email, otp, newPassword } = req.body;
            // 1. Verify OTP
            const check = verifyOtp(email, otp);
            if (!check.valid) return res.send(Response.FailResp("Invalid Email or Otp",check.message));
            // 2. Update password
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await registerModel.findOneAndUpdate({ email }, { password: hashedPassword });
            res.send(Response.SuccessResp("Password reset successfully","Password set."))
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error));
        }
    }

    async userResetPassword(req,res){
        try {
            const result = req.verified;
            const userEmail = result.userData.userDetails.email;
            const {oldPassword,newPassword,conformPassword}=req.body;
            const { error } = userValidation.resetPasswordSchema(req?.body);
            if (error) return res.send(Response.FailResp(error.message,'Validation Failed'));
            const user = await registerModel.findOne({ email: userEmail });
            if (!user) return res.send(Response.SuccessResp("User not Found",null));
            const isMatch = await bcrypt.compare(oldPassword, user.password);
            if (!isMatch) return res.send(Response.FailResp("Old password is incorrect.",null));
            if (newPassword !== conformPassword) return res.send(Response.FailResp("New password and confirm password do not match",null));
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            user.password = hashedPassword;
            await user.save();
            res.send(Response.SuccessResp("Password reset successfully", null));
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error));
        }
    }

}

module.exports=new UserService();