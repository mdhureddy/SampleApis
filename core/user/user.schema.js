const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String,unique:true },
  password: { type: String },
  username:{type:String,unique:true},
 user_profile: {
  type: [String], // array of strings (URLs)
  default: []
},
  // For users who signed up with social login but later set a password
  isPasswordSet: { type: Boolean, default: false },
  //Login Type
  loginType: { type: String, enum: ["email", "google", "facebook", "twitter", "github"], required: true },
  // Social login keys
  google_key: { type: String },
  facebook_key: { type: String },
  twitter_key: { type: String },
  github_key:{type:String},
  // New fields
  phone: { type: String },               
  country_code: { type: String },        
  date_of_birth: { type: Date },       
  createdAt: { type: Date, default: Date.now }
});

const registerModel = mongoose.model('user-register', registerSchema);
module.exports = registerModel;
