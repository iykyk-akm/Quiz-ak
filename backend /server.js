const express = require('express');
const app = express();
const port = 3000;

// Middleware to allow the frontend to access the backend (CORS)
const cors = require('cors');
app.use(cors());
app.use(express.json());
const path = require('path');

// Line 10: Tell the server where your frontend files are
app.use(express.static(path.join(__dirname, '../frontend')));

// Line 13: Set a.html as the default page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'a.html'));
});

const quizData = {
    "Python": [
        { id: 1, question: "Which keyword is used to create a function?", options: ["func", "def", "define"], answer: "def" },
        { id: 2, question: "What is the correct file extension for Python?", options: [".py", ".pyt", ".python"], answer: ".py" }
    ],
    "DSA": [
        { id: 1, question: "Which data structure is LIFO?", options: ["Queue", "Stack", "Tree"], answer: "Stack" }
    ],
    "Web Tech": [
        { id: 1, question: "What does HTML stand for?", options: ["Hyperlinks Text Markup Language", "Hyper Text Markup Language"], answer: "Hyper Text Markup Language" }
    ]
};

// Route: Get Quiz Questions by Category
app.get('/api/quiz/:category', (req, res) => {
    const category = req.params.category;
    const questions = quizData[category];
    
    if (questions) {
        res.json(questions);
    } else {
        res.status(404).send("Category not found");
    }
});

// Start Server
app.listen(port, () => {
    console.log(`Quiz Backend running at http://localhost:${port}`);
});