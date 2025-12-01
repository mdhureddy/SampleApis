const express=require('express');
const {adminVerifyToken}=require('../../middleware/verifyToken');
const adminController=require('./admin.controller');
const router=express.Router();

router.post('/admin-login',adminController.adminLogin);
router.get('/get-all-users',adminVerifyToken,adminController.getAllUsers);
module.exports=router