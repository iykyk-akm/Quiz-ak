// Function to fetch questions from the backend
async function selectQuiz(category) {
    try {
        // Fetching data from our Node.js server
        const response = await fetch(`http://localhost:3000/api/quiz/${category}`);
        const questions = await response.json();
        
        console.log("Fetched Questions:", questions);
        
        // Show the first question in an alert for now to prove it works
        alert(`Successfully fetched ${questions.length} questions for ${category}! First question: ${questions[0].question}`);
        
    } catch (error) {
        console.error("Error connecting to backend:", error);
        alert("Make sure your Node.js server is running on port 3000!");
    }
}