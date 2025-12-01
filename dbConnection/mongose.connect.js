const mongoose=require('mongoose');
const config=require('config');
const logger = require('../resources/Logs/logger.log');
const dbConnection=async()=>{
    try {

    await mongoose.connect(`mongodb://${config.get('mongo.host')}/${config.get('mongo.db_name')}`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
        logger.info('Mongo Database has been connected.');
        console.log('Mongo Database has been connected.');
    } catch (error) {
        logger.error(`Mongo issues : ${error}`);
    }
}
module.exports=dbConnection