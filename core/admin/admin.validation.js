const Joi=require('joi')
class AdminValidation{
    loginAdminVali(data){
        const schema=Joi.object({
            email: Joi.string()
                .email()
                .required()
                .messages({
                    "string.empty": "Email is required",
                    "string.email": "Email must be a valid email address"
                }),
            password: Joi.string()
                .min(6)
                .max(30)
                .required()
                .messages({
                    "string.empty": "Password is required",
                    "string.min": "Password must be at least 6 characters long",
                    "string.max": "Password must not exceed 30 characters"
                }),
        });
        return schema.validate(data);
    }
}

module.exports=new AdminValidation();