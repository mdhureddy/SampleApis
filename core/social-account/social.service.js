const config=require('config');
const registerModel=require('../user/user.schema');
const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");
const Response=require('../../Response/response')
const client = new OAuth2Client(config.get("google_api.client_id"));
const axios=require('axios')
class SocialService{
    async googleCallback(req,res){
        try {
            const { token } = req.body; // token from frontend
             // Verify Google token
            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: config.get("google_api.client_id"),
            });
            const payload = ticket.getPayload();
            const { sub, email, name, picture } = payload;
            // Check if user already exists
            let user = await registerModel.findOne({ email });
            let isNewUser = false;
            let isLinkedNow = false;
            if (!user) {
                // Create user if not exists
                    user = new registerModel({
                    name,
                    email,
                    user_profile: picture,
                    loginType: "google",
                    google_key: sub,
                    isPasswordSet: false,
                });
               isNewUser = true;
            }else {
                // User exists (registered via email or another provider)
                if (!user.google_key) {
                user.google_key = sub;
                user.loginType = "google"; // update login type to google
                await user.save();
                isLinkedNow = true;
                }
            }
            const jwtToken = jwt.sign({ id: user },config.get("SECRET_KEY"),{ expiresIn: "1d" });
            await user.save();
            res.send(Response.SocialMediaResp( isNewUser? "Account created via Google": isLinkedNow ? "Google account linked successfully": "Login successful",jwtToken,user))
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }

    async facebookCallback(req,res){
        try {
            console.log("madhu");
            
        } catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }

    async gitHubCallback(req,res){
        try {
            const { code } = req.query;
            if (!code)  return res.status(400).json({ success: false, message: "Code not provided" });
            // 1. Exchange code for access token
            const tokenResponse = await axios.post(
            "https://github.com/login/oauth/access_token",
            {
                client_id: config.get('git_hub.client_id'),
                client_secret: config.get('git_hub.secret_key'),
                code,
            },
            { headers: { Accept: "application/json" } }
            );
            const accessToken = tokenResponse.data.access_token;
            if (!accessToken)  return res.status(400).json({ success: false, message: "Failed to get access token" });
    
            // 2. Fetch user profile
            const userResponse = await axios.get("https://api.github.com/user", {
            headers: { Authorization: `token ${accessToken}` },
            });
            // 3. Fetch primary email (sometimes in separate API)
            const emailResponse = await axios.get("https://api.github.com/user/emails", {
            headers: { Authorization: `token ${accessToken}` },
            });

        const primaryEmail = emailResponse.data.find((e) => e.primary && e.verified)?.email;

        const githubData = {
        githubId: userResponse.data.id, // github key
        username: userResponse.data.login,
        name: userResponse.data.name,
        email: primaryEmail,
        avatar_url: userResponse.data.avatar_url,
        };
        let isNewUser = false;
        let isLinkedNow = false;
        // 4. Check if user already exists
        let user = await registerModel.findOne({ email: githubData.email });
        if (user) {
        // If user exists, update GitHub key & profile if missing
        if (!user.github_key) {
            user.github_key = githubData.githubId;
            isLinkedNow = true;
        }
        user.loginType = "github";
        if (!user.user_profile) user.user_profile = githubData.avatar_url;
        await user.save();
        } else {
        // If user doesn't exist, create new
        user = new registerModel({
            name: githubData.name || githubData.username,
            email: githubData.email,
            user_profile: githubData.avatar_url,
            loginType: "github",
            github_key: githubData.githubId,
            isPasswordSet: false,
        });
        isNewUser = true;
        await user.save();
        }
            const jwtToken = jwt.sign({ id: user },config.get("SECRET_KEY"),{ expiresIn: "1d" });
            res.send(Response.SocialMediaResp( isNewUser? "Account created via Github": isLinkedNow ? "Github account linked successfully": "Login successful",jwtToken,user))
            // return res.json({ success: true, data: githubData });
  }catch (error) {
            res.send(Response.FailResp("Internal Server Error",error))
        }
    }
}
module.exports=new SocialService()