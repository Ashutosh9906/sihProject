import { Router } from "express"
import { handleGetAllUsers, handleNewUser, handleUserLogin } from "../controllers/user.js";

const router = Router();

router.post("/createUser", handleNewUser);
router.post("/login", handleUserLogin);
router.get("/allUsers", handleGetAllUsers);

export default router;