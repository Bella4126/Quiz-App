import React from 'react';

const ResultScreen = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (percentage >= 80) return { message: "Excellent!", color: "text-success-500", bg: "bg-success-50" };
    if (percentage >= 60) return { message: "Good Job!", color: "text-primary-500", bg: "bg-primary-50" };
    if (percentage >= 40) return { message: "Not Bad!", color: "text-warning-500", bg: "bg-warning-50" };
    return { message: "Keep Practicing!", color: "text-error-500", bg: "bg-error-50" };
  };

  const scoreInfo = getScoreMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-fade-in">
        <div className="mb-8">
          <div className={`w-20 h-20 ${scoreInfo.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
            {percentage >= 60 ? (
              <svg className={`w-10 h-10 ${scoreInfo.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className={`w-10 h-10 ${scoreInfo.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          <h1 className={`text-2xl font-bold ${scoreInfo.color} mb-2`}>
            {scoreInfo.message}
          </h1>
          <p className="text-gray-600">Quiz completed!</p>
        </div>

        {/* Score Display */}
        <div className="mb-8">
          <div className="text-6xl font-bold text-gray-800 mb-2 animate-bounce-subtle">
            {percentage}%
          </div>
          <p className="text-gray-600 mb-4">
            You scored {score} out of {totalQuestions} questions correctly
          </p>
          
          {/* Score Breakdown */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Correct Answers</span>
              <span className="font-semibold text-success-500">{score}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Wrong Answers</span>
              <span className="font-semibold text-error-500">{totalQuestions - score}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Accuracy</span>
              <span className="font-semibold text-primary-500">{percentage}%</span>
            </div>
          </div>
        </div>

        {/* Performance Badge */}
        <div className="mb-6">
          {percentage >= 80 && (
            <div className="bg-success-50 border border-success-200 rounded-lg p-3">
              <p className="text-success-700 font-medium">🏆 Outstanding Performance!</p>
            </div>
          )}
          {percentage >= 60 && percentage < 80 && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
              <p className="text-primary-700 font-medium">👍 Great Work!</p>
            </div>
          )}
          {percentage >= 40 && percentage < 60 && (
            <div className="bg-warning-50 border border-warning-200 rounded-lg p-3">
              <p className="text-warning-700 font-medium">📚 Room for Improvement</p>
            </div>
          )}
          {percentage < 40 && (
            <div className="bg-error-50 border border-error-200 rounded-lg p-3">
              <p className="text-error-700 font-medium"> Keep Learning!</p>
            </div>
          )}
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
        >
          Take Quiz Again
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;