const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = mongoose.Schema({
 firstName: {
    type: String,
    required: true,
    minlength: 4,
    maximum: 100,
 },
 lastName: {
    type: String,
    
 },
 emailId: {
    type: String,
    lowercase: true,
    required: true,
    unique: true,
    trim: true,
    validate(value) {
        if (!validator.isEmail(value)) {
            throw new Error("Invalid Email address: " + value);
        }
    },
 },
password: {
    type: String,
    required: true,
    validate(value) {
        if (!validator.isStrongPassword(value)) {
            throw new Error("Enter a Strong Password: " + value);
        }
    },
 },
age: {
    type: Number,
    min: 18,
    
 },
gender: {
    type: String,
    validate(value){
        if (!["Male", "Female", "Other"].includes(value)){
            throw new Error("Gender data is not valid");
        }
    },
}, 
photoUrl: {
    type: String,
    default: "https://www.magnific.com/free-photos-vectors/jpg",
    validate(value) {
        if (!validator.isURL(value)) {
            throw new Error("Invalid Photo URL: " + value);
        }
    },
},
about: {
    type: String,
    default: "This is defaultabout of the user! ",
},
skills: {
    type: [String],
}, 
createdAt: {
    type: Date
}
},

{
timestamps: true,
}
);

userSchema.methods.getJWT = async  function () {
  const user = this;

  const token = await jwt.sign({ _id: user._id }, "DEV@Tinder$790", {
    expiresIn: "7d",
  });

  return token;
}

userSchema.methods.validatePassword = async function (passwordInputByUser) {
  const user = this;
  const passwordHash = user.password;

  const isPasswordValid = await bcrypt.compare(
    passwordInputByUser, 
    passwordHash
  );
return isPasswordValid;
}




module.exports = mongoose.model("User", userSchema);

