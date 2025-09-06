import { model, Schema } from "mongoose";

const quizSchema = new Schema({
    question: {
        type: String,
        required: true
    },
    option1: {
        type: String,
        required: true
    },
    option2: {
        type: String,
        required: true
    },
    option3: {
        type: String,
        required: true
    },
    option4: {
        type: String,
        required: true
    },
    solution: {
        type: Number,
        enum: [1, 2, 3, 4],
        required: true
    },
    explanation: {
        type: String,
        required: true
    }
}, {timestamps: true});

const Quiz = model("quizes", quizSchema);

export default Quiz;