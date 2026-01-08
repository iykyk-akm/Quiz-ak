import React, { useState } from 'react';
import './App.css';

// Mock Data (matches your Week 5 Backend structure)
const categories = [
  { name: 'Python', icon: '🐍', questions: 15 },
  { name: 'DSA', icon: '📊', questions: 20 },
  { name: 'Web Tech', icon: '🌐', questions: 10 }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleStartQuiz = (category) => {
    setSelectedCategory(category);
    alert(`Starting ${category} Quiz! (In a full app, this would load the questions)`);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Quiz Master React 🎯</h1>
        <p>Welcome, Second Year CSE Student!</p>
      </header>

      <main>
        {selectedCategory ? (
          <div className="quiz-view">
            <h2>Category: {selectedCategory}</h2>
            <button onClick={() => setSelectedCategory(null)}>Back to Dashboard</button>
            {/* Question component would go here */}
          </div>
        ) : (
          <div className="quiz-grid">
            {categories.map((cat) => (
              <div 
                key={cat.name} 
                className="category-card" 
                onClick={() => handleStartQuiz(cat.name)}
              >
                <div className="icon">{cat.icon}</div>
                <h3>{cat.name}</h3>
                <p>{cat.questions} Questions</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer>
        <p>&copy; 2026 | Atria Institute of Technology | Rotaract Assignment</p>
      </footer>
    </div>
  );
}

export default App;