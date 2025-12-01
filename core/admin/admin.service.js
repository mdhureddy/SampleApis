const response = require('../../Response/response');
const adminModel = require('./admin.schema');
const adminValidation=require('./admin.validation');
const  jwt=require('jsonwebtoken');
const config=require('config');
const registerModel = require('../user/user.schema');
class AdminServive{
    async adminLogin(req,res){
        try {
            const {email,password}=req.body;
            const {error}=adminValidation.loginAdminVali(req?.body);
            if (error) return res.send(response.FailResp(error.message,'Validation Failed'));
            const admin=await adminModel.findOne({email});
            if(!admin) return res.send(response.FailResp(error.message,"Invalid email"));
        /*     const hashpassword = await bcrypt.compare(password, admin.password);
            if (!hashpassword) return res.send(response.FailResp('Invalid details',"Invalid Password")); */
            if(password !== admin.password) return res.send(response.FailResp('Invalid details',"Invalid Password"));
            const jwtToken = jwt.sign({ adminDetails: admin },config.get("ADMIN_SECRET_KEY"),{ expiresIn: "1d" });
            res.send(response.SuccessRespAdmin('Admin Login Successfully',jwtToken,admin));
        } catch (error) {
            res.send(response.FailResp("Internal Server Error",error))
        }
    }
    async getAllUsers(req,res){
        try {
            const result=req.adminVerified;
            const data=await registerModel.find();
            return res.send(response.SuccessResp("Get All Users",data));
        } catch (error) {
            res.send(response.FailResp("Internal Server Error",error))
        }
    }
    
}
module.exports=new AdminServive();