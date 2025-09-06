import User from "../modules/user.js";
import { createTokenForUser } from "../utilities/authentication.js";

const handleResponse = (res, status, message, data = null) => {
    return res.status(status).json({
        status,
        message,
        data
    })
}

async function handleNewUser(req, res) {
    const { name, email, password } = req.body;
    try {
        const newUser = await User.create({
            name,
            email,
            password
        })
        const token = createTokenForUser(newUser._id.toString());
        res.cookie("token", token);
        return handleResponse(res, 201, "User added successfully", newUser);
    } catch (error) {
        return handleResponse(res, 400, "Internal Server Error", error);
    }
}

async function handleUserLogin(req, res){
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email })
        if(!user) return handleResponse(res, 404, "User Not Found");
        if(user.password != password) return handleResponse(res, 201, "Invalid Credentials");
        const token = createTokenForUser(user._id.toString());
        res.cookie("token", token);
        return handleResponse(res, 201, "User loggedin successfully", user);
    } catch (error) {
        return handleResponse(res, 400, "Internal Server Error", error);
    }
}

async function handleGetAllUsers(req, res) {
    try {
        const allUsers = await User.find();
        if(!allUsers) return handleResponse(res, 404, "Users not Found");
        return handleResponse(res, 200, "User Fetched successfully", allUsers);
    } catch (error) {
        return handleResponse(res, 400, "Internal Server Error", error);
    }
}

export {
    handleNewUser,
    handleGetAllUsers,
    handleUserLogin
}