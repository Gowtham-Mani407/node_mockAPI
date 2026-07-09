const userservice = require('../services/userservice');


//register
const registerUser = async (req, res) => {

    try {
        const user = await userservice.registeruser(req.body);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }

}

//login

const loginUser = async (req, res) => {

    try {
        const result = await userservice.loginUser(req.body);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

//get profile

const getProfile = async (req, res) => {
    const user = await userservice.getUserById(req.user.id);
    res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        user: user
    })
}

//getusers

const getAllUsers = async (req, res) => {

    try {

        const users = await userservice.getAllUsers();

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = { registerUser, loginUser, getProfile , getAllUsers} 