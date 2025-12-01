const Joi=require('joi')
class UserValidation{
    createUserVali(data){
        const schema=Joi.object({
            name: Joi.string()
                .min(3)
                .max(50)
                .required()
                .messages({
                    "string.empty": "Name is required",
                    "string.min": "Name must be at least 3 characters long",
                    "string.max": "Name must not exceed 50 characters"
                }),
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
            username: Joi.string()
                .alphanum()
                .min(3)
                .max(30)
                .required()
                .messages({
                    "string.empty": "Username is required",
                    "string.alphanum": "Username must contain only letters and numbers",
                    "string.min": "Username must be at least 3 characters long",
                    "string.max": "Username must not exceed 30 characters"
                }),
        });
        return schema.validate(data);
    }

    resetPasswordSchema(data){
         const schema=Joi.object({
            oldPassword: Joi.string()
                .min(6)
                .max(30)
                .required()
                .messages({
                "string.empty": "Old password is required",
                "string.min": "Old password must be at least 6 characters long",
                "string.max": "Old password must not exceed 30 characters",
            }),
            newPassword: Joi.string()
                .min(6)
                .max(30)
                .required()
                .messages({
                "string.empty": "New password is required",
                "string.min": "New password must be at least 6 characters long",
                "string.max": "New password must not exceed 30 characters",
            }),
            conformPassword: Joi.string()
                .valid(Joi.ref("newPassword"))
                .required()
                .messages({
                "any.only": "Confirm password must match new password",
                "string.empty": "Confirm password is required",
            }),
         });
         return schema.validate(data);
    }
}

module.exports=new UserValidation();