const Response=require( '../Response/response.js');
const config=require('config');
const jwt=require('jsonwebtoken');

async function verifyToken(req, res, next) {
    try {
        const token = JSON.stringify(req.header('x-access-token'));
        if (!token) return res.status(401).send(Response.tokenFailResp('Access token is required '));
        jwt.verify(JSON.parse(token), config.get('SECRET_KEY'), async (error, userData) => {
        if (error) return res.status(401).send(Response.tokenFailResp('Invalid access token'));
        const result = {
            state: true,
            userData,
        };
        req.verified = result;
        next();
        });
    } catch (e) {
        return res.status(401).send(Response.tokenFailResp('Invalid access token'));
    }
}

async function adminVerifyToken(req,res,next){
    try {
        const token = JSON.stringify(req.header('x-access-token'));
        if (!token) return res.status(401).send(Response.tokenFailResp('Access token is required '));
        jwt.verify(JSON.parse(token), config.get('ADMIN_SECRET_KEY'), async (error, adminData) => {
        if (error) return res.status(401).send(Response.tokenFailResp('Invalid access token'));
        const result = {
            state: true,
            adminData,
        };
        req.adminVerified = result;
        next();
        });
    } catch (error) {
        return res.status(401).send(Response.tokenFailResp('Invalid access token'));
    }
}

module.exports={verifyToken,adminVerifyToken};
