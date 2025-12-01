const SocialService=require('./social.service')
class Social{
    async googleCallback(req,res,next){
         /* 
            #swagger.tags = ['Social']
            #swagger.description = 'This route for user google register or login.'
            #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'User google data',
                schema: { $ref: '#/definitions/UserGoogleSocial' }
            }
        */
        
       return await  SocialService.googleCallback(req,res,next);
    }
    async facebookCallback(req,res,next){
        
        return await SocialService.facebookCallback(req,res,next);
    }

    async gitHubCallback(req,res,next){
        return await SocialService.gitHubCallback(req,res,next);
    }
    
}
module.exports=new Social();