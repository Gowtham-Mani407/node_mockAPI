const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRepository = require('../repositories/userRepository');


//register user
const registeruser = async (userData) => {

    const existingUser = await userRepository.finduserByemail(userData.email)

    if (existingUser) {
        throw new Error('User with this email already exists');
    }

    const hashedpassword = await bcrypt.hash(userData.password, 10);

    const newuser = {
        ...userData,
        password: hashedpassword
    }

    return await userRepository.createUser(newuser);
}

//login user

const loginUser = async ({ email, password }) => {
    const user = await userRepository.finduserByemail(email);

    if (!user) {
        throw new Error('Invalid email or password');
    }

    //compare password
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    //Generate JWT token 
    const token = jwt.sign(
        {
            id: user._id,

        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    return {
        token, user
    }

}

const getUserById = async (id) => {
    return await userRepository.getUserById(id);
};

const getAllUsers = async () => {
    return await userRepository.getAllUsers();
};


module.exports = { registeruser, loginUser, getUserById, getAllUsers } 