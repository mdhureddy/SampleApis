const express=require('express')
const config=require('config');
const swaggerUi = require('swagger-ui-express');
const dbConnection = require('./dbConnection/mongose.connect');
const fs=require('fs');
const cors=require('cors')
const Routes=require('./resources/routes/public.routes');
const { swaggerAuthLogger, auth } = require('./resources/views/swaggerAuth');
const Logger  = require('./resources/Logs/logger.log');

const swaggerFile = JSON.parse(fs.readFileSync('./resources/views/swagger-api-view.json', 'utf-8'));
dbConnection();
const app=express();
app.use(cors({ origin: '*' }));
app.use(express.json());
new Routes(app);
process
    .on('unhandledRejection', (reason, promise) => {
        console.log('Unhandled Rejection: ', reason, 'Promise', promise);
        Logger.error(`: ---- : unhandledRejection : ---- : ${reason} : ---- : Unhandled Rejection at Promise : ---- : ${promise} : ---- :`);
    })
    .on('warning', (reason, promise) => {
        Logger.error(`: ---- :warning : ---- : ${reason} : ---- : warning message : ---- : ${promise} : ---- :`);
    })
    .on('uncaughtException', err => {
        console.log('Uncaught Exception:', err);
        Logger.error(`: ---- : uncaughtException : ---- : ${err} : ---- : Uncaught Exception thrown : ---- :`);
        process.exit(1);
    });
 app.get('/',(req,res,next)=>{
        res.send("Working.......!");
    })
app.use('/api-doc',auth, swaggerAuthLogger, swaggerUi.serve, swaggerUi.setup(swaggerFile));
const port=config.get('users_data.port');
app.listen(port,()=>{
    Logger.info(`service listening on ${config.get('users_data.host_url')} with ${process.env.NODE_ENV} Environment!`);
    console.log(`service listening on ${config.get('users_data.host_url')} with ${process.env.NODE_ENV} Environment!`);
    
})