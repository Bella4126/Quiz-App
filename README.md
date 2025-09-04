# Quiz App

A modern, interactive quiz application built with React and Tailwind CSS.

## Features

- **Interactive Quiz Interface**: Clean and intuitive design for answering questions
- **Timer Functionality**: 30-second timer for each question with visual countdown
- **Score Tracking**: Real-time scoring with detailed results
- **Progress Indicator**: Visual progress bar showing quiz completion
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Multiple Categories**: Questions from various topics (Geography, Science, Mathematics, etc.)
- **Performance Feedback**: Detailed results with percentage scores and performance badges
- **Restart Functionality**: Easy quiz restart for multiple attempts

## Project Structure

```
quiz-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── StartScreen.jsx         # Welcome screen with quiz info
│   │   ├── QuizQuestion.jsx        # Main quiz interface
│   │   ├── ResultScreen.jsx        # Results display with scores
│   │   └── LoadingScreen.jsx       # Loading animation
│   ├── data/
│   │   └── questions.json          # Quiz questions database
│   ├── hooks/
│   │   └── useQuiz.js             # Quiz state management hook
│   ├── utils/
│   │   └── quizUtils.js           # Utility functions
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Global styles
│   ├── index.css                  # Tailwind CSS imports
│   └── main.jsx                   # Application entry point
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Data Storage**: JSON file
- **Icons**: Heroicons (via Tailwind CSS)
- **Fonts**: Inter (Google Fonts)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Usage

1. **Start Quiz**: Click "Start Quiz" from the welcome screen
2. **Answer Questions**: Select your answer and click "Submit Answer"
3. **Timer**: Each question has a 30-second timer
4. **Progress**: Track your progress with the visual progress bar
5. **Results**: View detailed results including score percentage and performance feedback
6. **Restart**: Take the quiz again by clicking "Take Quiz Again"

## Configuration

### Adding Questions

Questions are stored in `src/data/questions.json`. Each question follows this format:

```json
{
  "id": 1,
  "question": "Your question text here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correct": 2,
  "category": "Category Name"
}
```

- `id`: Unique identifier for the question
- `question`: The question text
- `options`: Array of 4 possible answers
- `correct`: Index of the correct answer (0-3)
- `category`: Question category for organization

### Customizing Timer

To change the timer duration, modify the initial `timeLeft` state in `QuizQuestion.jsx`:

```jsx
const [timeLeft, setTimeLeft] = useState(30); // Change 30 to desired seconds
```

### Styling Customization

The app uses Tailwind CSS with custom configurations in `tailwind.config.js`. Key customizations include:

- **Colors**: Primary blue, success green, warning orange, error red
- **Animations**: Custom fade-in, slide-in, and bounce effects
- **Typography**: Inter font family
- **Breakpoints**: Standard Tailwind responsive breakpoints

## Component Architecture

### StartScreen
- Displays quiz information and instructions
- Shows total questions, timer info, and categories
- Handles quiz initialization

### QuizQuestion
- Main quiz interface with timer and progress tracking
- Handles question display and answer selection
- Manages timer countdown and automatic progression

### ResultScreen
- Shows final score and performance feedback
- Displays detailed score breakdown
- Provides restart functionality

### useQuiz Hook
- Manages all quiz state (current question, score, progress)
- Handles quiz flow logic
- Provides clean API for quiz operations

## Performance Features

- **Optimized Re-renders**: Uses React hooks efficiently
- **Smooth Animations**: CSS-based animations for better performance
- **Responsive Images**: Optimized for different screen sizes
- **Fast Loading**: Minimal bundle size with efficient imports

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project follows these conventions:
- **React**: Functional components with hooks
- **Styling**: Tailwind CSS classes with minimal custom CSS
- **File Naming**: PascalCase for components, camelCase for utilities
- **Code Organization**: Feature-based folder structure

## Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details