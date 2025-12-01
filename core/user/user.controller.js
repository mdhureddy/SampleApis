const UserService=require('../user/user.service')
class User{
    async userRegister(req,res,next){
        /* 
            #swagger.tags = ['User']
            #swagger.summary = 'Register a new user'
            #swagger.description = 'This route registers a new user with name, email, password, and username.'
            #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'User registration details',
                schema: { $ref: '#/definitions/UserDetails' }
                
            }
        */
       return await UserService.userRegister(req,res,next);
    }

    async userLogin(req,res,next){
         /* 
            #swagger.tags = ['User']
            #swagger.summary = 'Login Details'
            #swagger.description = 'This route allows login using either email or username along with password.'
            #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'Login with email/username and password',
                schema: { $ref: '#/definitions/UserLoginDetails' }
                
            }
        */

        return await UserService.userLogin(req,res,next); 
    }

    async fetchUserDetails(req,res,next){
        /* 
            #swagger.tags = ['User']
            #swagger.summary = 'Get User Details'
            #swagger.description = 'This route is for fetching authenticated user details.'
            #swagger.parameters['x-access-token'] = {
                in: 'header',
                required: true,
                description: 'JWT access token for authentication',
                type: 'string',
                example: 'your-jwt-token-here'
            }
            #swagger.parameters['id'] = {
                in: 'path',
                required: true,
                description: 'The ID of the user to get',
                type: 'string',
                example: '64fa6d2b1234567890abcdef'
            }
        */
        return await UserService.fetchUserDetails(req,res,next);
    }
    async deleteUserDetails(req,res,next){
        /* 
            #swagger.tags = ['User']
            #swagger.summary = 'Delete User Details'
            #swagger.description = 'This route is for deleting user details.'
            #swagger.parameters['x-access-token'] = {
                in: 'header',
                required: true,
                description: 'JWT access token',
                type: 'string',
                example: 'your-jwt-token-here'
            }

            #swagger.parameters['id'] = {
                in: 'body',
                required: true,
                description: 'The ID of the user to delete',
                schema: {
                    id: '64fa6d2b1234567890abcdef'
                }
            }

        */
        return await UserService.deleteUserDetails(req,res,next)
    }
    async userForgetPasword(req,res,next){
        /* 
            #swagger.tags = ['User']
            #swagger.summary = 'User Forgot Password'
            #swagger.description = 'This route is used when a user forgets their password. It sends an OTP to the registered email.'
             #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'Email of the user to receive the OTP',
                schema: { $ref: '#/definitions/UserForgetPassword' }
                
            }
        */
        return await UserService.userForgetPasword(req,res,next);
    }
    async verifyOtpAndSetPassword(req,res,next){
        /* 
            #swagger.tags = ['User']
            #swagger.summary = 'Set User Password'
            #swagger.description = 'This route allows a user to set a new password (used in the forget password flow).'
             #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'User email, OTP, and new password',
                schema: { $ref: '#/definitions/UserSetPassword' }
                
            }
        */
        return await UserService.verifyOtpAndSetPassword(req,res,next);
    }
    async userResetPassword(req,res,next){
        /*  
            #swagger.tags = ['User']
            #swagger.summary = 'Reset Password'
            #swagger.description = 'This route allows a logged-in user to reset their password.'
            #swagger.parameters['x-access-token'] = {
                in: 'header',
                required: true,
                description: 'JWT access token',
                type: 'string',
                example: 'your-jwt-token-here'
            }
              #swagger.parameters['data'] = {
                in: 'body',
                required: true,
                description: 'Request body containing old password, new password, and confirm password',
                schema: { $ref: '#/definitions/UserResetPassword' }
                
            }   
         */
        return await UserService.userResetPassword(req,res,next);
    }
   
}
module.exports=new User();