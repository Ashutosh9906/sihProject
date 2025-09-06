import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
configDotenv();

const handleResponse = (res, status, message, data = null) => {
    return res.status(status).json({
        status,
        message,
        data
    })
}

function createTokenForUser(id) {
    const token = jwt.sign({id}, process.env.SECRET);
    return token;
}

function verifyTokenUser(req, res, next) {
    try {
        const token = req.cookies?.token;
        // console.log(token);
        if (!token) return handleResponse(res, 404, "User is LoggedOut");
        const user = jwt.verify(token, process.env.SECRET);
        if (!user) return handleResponse(res, 403, "User is unauthenticated");
        req.user = user.id;
        next();
    } catch (error) {
        return handleResponse(res, 400, "Internal Server Error", error);
    }
}

export {
    createTokenForUser,
    verifyTokenUser
}