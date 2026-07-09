const jwt = require("jsonwebtoken");

const authmiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization header missing"
            })
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();


    } catch (err) {

        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token"
        });
    }
}

module.exports = authmiddleware;