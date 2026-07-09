const User = require('../models/user');

const createUser = async (userData) => {
    return await User.create(userData);
};

const finduserByemail = async (email) => {
    return await User.findOne({ email });
}

const getUserById = async (id) => {
    return await User.findById(id).select("-password"); //Return everything except the password.
};

const getAllUsers = async () => {
    return await User.find().select("-password");
}

module.exports = { createUser, finduserByemail , getUserById , getAllUsers }