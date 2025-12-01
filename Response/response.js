class Response{
    validationFailResp(message, error) {
        return {
            statusCode: 400,
            body: {
                status: 'failed',
                message: message,
                error: error,
            },
        };
    }
    SuccessRespAdmin(msg,token,data){
        return {
            statusCode: 201,
            body: {
                status: 'success',
                message:msg,
                token: token,
                data: data,
            },
        };
    }
    SuccessResp(message, data) {
        return {
            statusCode: 201,
            body: {
                status: 'success',
                message: message,
                data: data,
            },
        };
    }
    FailResp(msg, err) {
        return {
            statusCode: 400,
            body: {
                status: 'failed',
                message: msg,
                error: err,
            },
        };
    }
    SocialMediaResp(msg,data,user){
        return{
           statusCode: 202,
            body: {
                status: 'success',
                message: msg,
                token: data,
                user:user
            }, 
        }
    }
     tokenFailResp(message, error) {
        return {
            statusCode: 400,
            body: {
                status: 'failed',
                message: message,
                error: error,
            },
        };
    }
}
module.exports=new Response();