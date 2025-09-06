import Quiz from "../modules/quizesQuestion.js";
import User from "../modules/user.js";

const handleResponse = (res, status, message, data = null) => {
    return res.status(status).json({
        status,
        message,
        data
    })
}

async function handleAddQuestions(req, res) {
    const { question, option1, option2, option3, option4, solution, explanation } = req.body;
    try {
        const newQuiz = await Quiz.create({
            question,
            option1,
            option2,
            option3,
            option4,
            solution,
            explanation
        });
        handleResponse(res, 201, "Quiz added successfully", newQuiz);
    } catch (error) {
        handleResponse(res, 400, "Internal Server Error", error);
    }
}

async function handleGetQuizes(req, res) {
    try {
        const questions = await Quiz.aggregate([{ $sample: { size: 2 } }, { $project: { solution: 0, explanation: 0 } }]);
        handleResponse(res, 200, "Quizes fetched successfully", questions);
    } catch (error) {
        handleResponse(res, 400, "Internal Server Error", error);
    }
}

async function handleSubmitQuiz(req, res) {
    const submission = req.body;
    try {
        let totalPoints = 0;
        let data = {
            questions: [],
            totalPoints: 0
        };
        const userId = req.user;
        const user = await User.findById(userId);
        let points = 0;
        for (let que of submission) {
            const quiz = await Quiz.findById(que.id);

            if (!quiz) {
                handleResponse(res, 404, "Quiz not found");
            }

            if (quiz.solution == que.ans) {
                data.totalPoints += 10;
                points = 10;
            } else {
                points = 0;
            }

            data.questions.push({
                question: quiz.question,
                yourAnswer: que.ans,
                solution: quiz.solution,
                explanation: quiz.explanation,
                points: points
            })
        }
        user.totalPoints += data.totalPoints;
        await user.save();
        handleResponse(res, 200, "Quizes Solved Well", data);
    } catch (error) {
        console.log("Error: ", error);
        handleResponse(res, 400, "Internal Server Error", error);
    }
}

async function handleLeaderBoard(req, res) {
    try {
        const topUsers = await User.find()
            .sort({ totalPoints: -1 })
            .limit(2);
        return handleResponse(res, 200, "Top 10 users fetched successfully", topUsers);
    } catch (error) {
        console.log("Error: ", error);
        handleResponse(res, 400, "Internal Server Error", error);
    }
}

export {
    handleAddQuestions,
    handleGetQuizes,
    handleSubmitQuiz,
    handleLeaderBoard
}