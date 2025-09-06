import express from "express";
import { configDotenv } from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
configDotenv();

const app=express();
const PORT=process.env.PORT;

import quizRoutes from "./routes/quizesRoutes.js";
import userRoutes from "./routes/user.js"
import { verifyTokenUser } from "./utilities/authentication.js";

mongoose.connect(process.env.MONGO_URL)
                .then(() => console.log("MongoDB Connected"));

app.use(express.json());
app.use(cookieParser());

app.use("/api/user", userRoutes)
app.use("/api/quiz", verifyTokenUser, quizRoutes);

app.listen(PORT, () => {
    console.log(`Server started at PORT:${PORT}`)
})