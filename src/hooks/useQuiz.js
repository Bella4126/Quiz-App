import { useState, useCallback } from 'react';

const useQuiz = (questions) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const startQuiz = useCallback(() => {
    setQuizStarted(true);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
  }, []);

  const answerQuestion = useCallback((answerIndex) => {
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correct;
    
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }

    setUserAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      selectedAnswer: answerIndex,
      correctAnswer: currentQuestion.correct,
      isCorrect
    }]);

    setTimeout(() => {
      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      } else {
        setQuizCompleted(true);
      }
    }, 1500);
  }, [currentQuestionIndex, questions]);

  const timeUp = useCallback(() => {
    answerQuestion(-1); // -1 indicates time up (no answer selected)
  }, [answerQuestion]);

  const restartQuiz = useCallback(() => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
  }, []);

  return {
    currentQuestionIndex,
    currentQuestion: questions[currentQuestionIndex],
    score,
    userAnswers,
    quizStarted,
    quizCompleted,
    totalQuestions: questions.length,
    startQuiz,
    answerQuestion,
    timeUp,
    restartQuiz
  };
};

export default useQuiz;