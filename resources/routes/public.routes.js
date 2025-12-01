
const userRouter=require('../../core/user/user.routes')
const socialRouter=require('../../core/social-account/social.routes')
const adminRouter=require('../../core/admin/admin.routes');
class Routes {
    constructor(app) {
        app.use('/v1/user', userRouter);
        app.use('/v1/social',socialRouter);
        app.use('/v1/admin',adminRouter);
    }
    configureCors(app) {
        app.use((_req, res, next) => {
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'POST, PUT, DELETE, GET');
            res.setHeader('Cache-Control', 'no-cache');
            next();
        });
    }
}
module.exports=Routes
