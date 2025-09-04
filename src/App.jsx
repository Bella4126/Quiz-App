import React, { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizQuestion from './components/QuizQuestion';
import ResultScreen from './components/ResultScreen';
import LoadingScreen from './components/LoadingScreen';
import useQuiz from './hooks/useQuiz';
import questionsData from './data/questions.json';
import './App.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    currentQuestionIndex,
    currentQuestion,
    score,
    quizStarted,
    quizCompleted,
    totalQuestions,
    startQuiz,
    answerQuestion,
    timeUp,
    restartQuiz
  } = useQuiz(questions);

  useEffect(() => {
    // Simulate loading time and set questions
    const loadQuestions = () => {
      setTimeout(() => {
        setQuestions(questionsData.questions);
        setLoading(false);
      }, 1000);
    };

    loadQuestions();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!quizStarted) {
    return <StartScreen onStart={startQuiz} totalQuestions={totalQuestions} />;
  }

  if (quizCompleted) {
    return (
      <ResultScreen 
        score={score} 
        totalQuestions={totalQuestions} 
        onRestart={restartQuiz} 
      />
    );
  }

  return (
    <QuizQuestion
      question={currentQuestion}
      currentQuestion={currentQuestionIndex}
      totalQuestions={totalQuestions}
      onAnswer={answerQuestion}
      onTimeUp={timeUp}
    />
  );
}

export default App;