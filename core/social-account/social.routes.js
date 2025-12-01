const Router=require('express');
const SocialServ=require('./social.controller');
const router = Router();
router.post('/google',SocialServ.googleCallback);
router.get('/github/callback',SocialServ.gitHubCallback)
router.post('/facebook',SocialServ.facebookCallback);
module.exports=router