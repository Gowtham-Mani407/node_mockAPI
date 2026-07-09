const express = require('express');
const router = express.Router();

const usercontroller = require('../controllers/usercontroller');
const authMiddleware = require("../middlewares/authMiddleware");


router.post('/register', usercontroller.registerUser);
router.post("/login", usercontroller.loginUser);
router.get("/profile", authMiddleware, usercontroller.getProfile)
router.get(
    "/users",
    authMiddleware,
    usercontroller.getAllUsers
);

module.exports = router;  