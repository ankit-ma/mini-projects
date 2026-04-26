import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Layout from './components/Layout'
import TodoManager from './projects/todo-manager/TodoManager'
import Notepad from './projects/notepad/Notepad'
import BasicCalculator from './projects/basic-calculator/BasicCalculator'
import ScientificCalculator from './projects/scientific-calculator/ScientificCalculator'
import DigitalClock from './projects/digital-clock/DigitalClock'
import WeatherApp from './projects/weather-app/WeatherApp'
import CurrencyConverter from './projects/currency-converter/CurrencyConverter'
import AiChatbot from './projects/ai-chatbot/AiChatbot'
import ImageEditor from './projects/image-editor/ImageEditor'
import FileExplorer from './projects/file-explorer/FileExplorer'
import MediaPlayer from './projects/media-player/MediaPlayer'
import QuizApp from './projects/quiz-app/QuizApp'
import PdfViewer from './projects/pdf-viewer/PdfViewer'
import ExcelViewer from './projects/excel-viewer/ExcelViewer'
import TextToSpeech from './projects/text-to-speech/TextToSpeech'
import SpeechToText from './projects/speech-to-text/SpeechToText'
import TicTacToe from './projects/tic-tac-toe/TicTacToe'
import RockPaperScissors from './projects/rock-paper-scissors/RockPaperScissors'
import SnakeGame from './projects/snake-game/SnakeGame'
import PongGame from './projects/pong-game/PongGame'
import TetrisGame from './projects/tetris-game/TetrisGame'
import SudokuGame from './projects/sudoku-game/SudokuGame'
import ChessGame from './projects/chess-game/ChessGame'
import GuessWord from './projects/guess-word/GuessWord'
import GuessNumber from './projects/guess-number/GuessNumber'
import Hangman from './projects/hangman/Hangman'
import NumberSeriesPuzzle from './projects/number-series-puzzle/NumberSeriesPuzzle'
import ResumeBuilder from './projects/resume-builder/ResumeBuilder'
import WorldHeritageMap from './projects/world-heritage-map/WorldHeritageMap'
const projects = [
  { path: 'todo-manager', name: 'ToDo Manager', element: <TodoManager /> },
  { path: 'notepad', name: 'Notepad', element: <Notepad /> },
  { path: 'basic-calculator', name: 'Basic Calculator', element: <BasicCalculator /> },
  { path: 'scientific-calculator', name: 'Scientific Calculator', element: <ScientificCalculator /> },
  { path: 'digital-clock', name: 'Digital Clock', element: <DigitalClock /> },
  { path: 'weather-app', name: 'Weather App', element: <WeatherApp /> },
  { path: 'currency-converter', name: 'Currency Converter', element: <CurrencyConverter /> },
  { path: 'ai-chatbot', name: 'AI Chatbot', element: <AiChatbot /> },
  { path: 'image-editor', name: 'Image Editor', element: <ImageEditor /> },
  { path: 'file-explorer', name: 'File Explorer', element: <FileExplorer /> },
  { path: 'media-player', name: 'Media Player', element: <MediaPlayer /> },
  { path: 'quiz-app', name: 'Quiz App', element: <QuizApp /> },
  { path: 'pdf-viewer', name: 'PDF Viewer', element: <PdfViewer /> },
  { path: 'excel-viewer', name: 'Excel Viewer', element: <ExcelViewer /> },
  { path: 'text-to-speech', name: 'Text to Speech', element: <TextToSpeech /> },
  { path: 'speech-to-text', name: 'Speech to Text', element: <SpeechToText /> },
  { path: 'tic-tac-toe', name: 'Tic Tac Toe', element: <TicTacToe /> },
  { path: 'rock-paper-scissors', name: 'Rock Paper Scissors', element: <RockPaperScissors /> },
  { path: 'snake-game', name: 'Snake Game', element: <SnakeGame /> },
  { path: 'pong-game', name: 'Pong Game', element: <PongGame /> },
  { path: 'tetris-game', name: 'Tetris Game', element: <TetrisGame /> },
  { path: 'sudoku-game', name: 'Sudoku Game', element: <SudokuGame /> },
  { path: 'chess-game', name: 'Chess Game', element: <ChessGame /> },
  { path: 'guess-word', name: 'Guess Word', element: <GuessWord /> },
  { path: 'guess-number', name: 'Guess Number', element: <GuessNumber /> },
  { path: 'hangman', name: 'Hangman', element: <Hangman /> },
  { path: 'number-series-puzzle', name: 'Number Series Puzzle', element: <NumberSeriesPuzzle /> },
  { path: 'resume-builder', name: 'Resume Builder', element: <ResumeBuilder /> },
  { path: 'world-heritage-map', name: 'World Heritage Map', element: <WorldHeritageMap /> },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      {projects.map((project) => (
        <Route
          key={project.path}
          path={`/project/${project.path}`}
          element={<Layout title={project.name}>{project.element}</Layout>}
        />
      ))}
    </Routes>
  )
}
