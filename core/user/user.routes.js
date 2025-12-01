const Router=require('express');
const UserService=require('./user.controller');
const {verifyToken}=require('../../middleware/verifyToken')
const router = Router();

router.post('/user-register', UserService.userRegister);
router.post('/user-login',UserService.userLogin);
router.get('/get-user-details/:id',verifyToken,UserService.fetchUserDetails);
router.delete('/delete-user-details',verifyToken,UserService.deleteUserDetails);
router.post('/user-forgot-password',UserService.userForgetPasword)
router.post('/user-verify-otp',UserService.verifyOtpAndSetPassword);
router.post('/user-reset-password',verifyToken,UserService.userResetPassword);


module.exports=router 
