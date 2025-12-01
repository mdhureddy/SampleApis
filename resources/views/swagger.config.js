const swaggerAutogen= require('swagger-autogen');
const swagger = swaggerAutogen();
const config=require('config');

const doc = {
   info: {
        app_version: config.get('app_version') ?? '1.0.0',
        title: 'All Concept`s', // by default: "REST API"
        description: 'Documentation', // by default: ""
    },
   host: config.get('swagger_host_url'), // by default: "localhost:3000"
    basePath: '/', // by default: "/"
    schemes: ['http', 'https'], // by default: ['http']
    consumes: ['application/json', 'application/x-www-form-urlencoded'],
    produces: ['application/json'],
    tags: [
       { name: 'User', description: 'User Endpoints', summary: 'Secured' },
    ],
    securityDefinitions: {
        AccessToken: {
        type: 'apiKey',
        in: 'header',
        name: 'x-access-token',
        description:
            'Please provide the valid access token, if you dont have please login and get the token as response!',
        },
        // Bearer: {
        // type: 'apiKey',
        // name: 'Authorization',
        // in: 'header',
        // description:
        //     'Enter your bearer token in the format **Bearer &lt;token>**',
        // },
    }, // by default: empty object
    definitions: {
        UserDetails: {
            name: 'John Doe',
            email: 'john@example.com',
            password: 'secret123',
            username: 'johndoe',
        }, 
         UserGoogleSocial: {
            _id: '64fa6d2b1234567890abcdef',
            name: 'John Doe',
            email: 'john@example.com',
            user_profile: 'https://example.com/profile.jpg',
            loginType: 'google',
            google_key: 'google-oauth-sub',
            isPasswordSet: false,
            createdAt: '2025-09-11T00:00:00Z'
        },
        UserLoginDetails:{
            identifier: "john@example.com or johndoe", // username or email
            password: "secret123"     // always required
        },
        UserForgetPassword:{
            email:"example@gmail.com"
        },
        UserSetPassword:{
            email:"example@gmail.com",
            otp:"236456",
            newPassword:"example123"
        },
        UserResetPassword:{
            oldPassword:"",
            newPassword:"",
            conformPassword:""
        },
        AdminLoginDetails:{
            email:'admin@gmail.com',
            password:'admin123'
        }
    }, // by default: empty object
         

};

const outputFile = '../../resources/views/swagger-api-view.json';
const endpointsFiles = ['../routes/public.routes'];

/* NOTE: if you use the express Router, you must pass in the
   'endpointsFiles' only the root file where the route starts,
   such as: index.js, app.js, routes.js, ... */

 swagger(outputFile, endpointsFiles, doc);