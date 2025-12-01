const AdminServive=require('./admin.service')
class Admin{
    async adminLogin(req,res,next){
         /* 
            #swagger.tags = ['Admin']
            #swagger.summary = 'Admin Details' 
            #swagger.description = 'This route allows login using email and password.'
            #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'Login with email and password',
                schema: { $ref: '#/definitions/AdminLoginDetails' }
                
            }
        */
        return AdminServive.adminLogin(req,res,next);
    }

    async getAllUsers(req,res,next){
         /* 
            #swagger.tags = ['Admin']
            #swagger.summary = 'Admin Get All users Details' 
            #swagger.description = 'This route allows to get all users details by admin'
             #swagger.parameters['x-access-token'] = {
                in: 'header',
                required: true,
                description: 'JWT access token for authentication to get all users details',
                type: 'string',
                example: 'your-jwt-token-here'
            }
        */
        return AdminServive.getAllUsers(req,res,next);
    }
}
module.exports=new Admin();