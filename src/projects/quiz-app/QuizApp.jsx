import { useState, useEffect } from 'react'

const QUIZZES = {
  'General Knowledge': [
    { q: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Madrid'], answer: 2 },
    { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], answer: 1 },
    { q: 'What is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 3 },
    { q: 'Who painted the Mona Lisa?', options: ['Picasso', 'Da Vinci', 'Van Gogh', 'Monet'], answer: 1 },
    { q: 'What year did World War II end?', options: ['1943', '1944', '1945', '1946'], answer: 2 },
  ],
  'Science': [
    { q: 'What is the chemical symbol for Gold?', options: ['Go', 'Gd', 'Au', 'Ag'], answer: 2 },
    { q: 'What is the speed of light (approx)?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '100,000 km/s'], answer: 0 },
    { q: 'What gas do plants absorb?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], answer: 2 },
    { q: 'What is the hardest natural substance?', options: ['Gold', 'Iron', 'Diamond', 'Platinum'], answer: 2 },
    { q: 'How many bones are in the human body?', options: ['186', '206', '226', '256'], answer: 1 },
  ],
  'Technology': [
    { q: 'Who founded Microsoft?', options: ['Steve Jobs', 'Bill Gates', 'Elon Musk', 'Jeff Bezos'], answer: 1 },
    { q: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit'], answer: 0 },
    { q: 'Which language is used for web styling?', options: ['HTML', 'Python', 'CSS', 'Java'], answer: 2 },
    { q: 'What does HTTP stand for?', options: ['HyperText Transfer Protocol', 'High Tech Transfer Protocol', 'HyperText Transmission Process', 'None'], answer: 0 },
    { q: 'What year was the first iPhone released?', options: ['2005', '2006', '2007', '2008'], answer: 2 },
  ],
  'Mathematics': [
    { q: 'What is the value of Pi (approx)?', options: ['3.14', '2.71', '1.61', '3.33'], answer: 0 },
    { q: 'What is 15% of 200?', options: ['20', '25', '30', '35'], answer: 2 },
    { q: 'What is the square root of 144?', options: ['10', '11', '12', '13'], answer: 2 },
    { q: 'What comes next: 1, 1, 2, 3, 5, ?', options: ['6', '7', '8', '9'], answer: 2 },
    { q: 'How many sides does a hexagon have?', options: ['5', '6', '7', '8'], answer: 1 },
  ],
}

export default function QuizApp() {
  const [category, setCategory] = useState('')
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [done, setDone] = useState(false)
  const [timer, setTimer] = useState(30)
  const [started, setStarted] = useState(false)

  const questions = QUIZZES[category] || []

  useEffect(() => {
    if (!started || done) return
    if (timer <= 0) { handleNext(); return }
    const id = setInterval(() => setTimer(t => t - 1), 1000)
    return () => clearInterval(id)
  }, [timer, started, done])

  const startQuiz = (cat) => { setCategory(cat); setCurrent(0); setScore(0); setAnswers([]); setDone(false); setTimer(30); setStarted(true); setSelected(null) }

  const handleAnswer = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    const correct = idx === questions[current].answer
    if (correct) setScore(s => s + 1)
    setAnswers(a => [...a, { question: current, selected: idx, correct }])
  }

  const handleNext = () => {
    if (current + 1 >= questions.length) { setDone(true); return }
    setCurrent(c => c + 1); setSelected(null); setTimer(30)
    if (selected === null) setAnswers(a => [...a, { question: current, selected: -1, correct: false }])
  }

  if (!started) return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-8 shadow-2xl text-center">
        <div className="text-5xl mb-4">🧠</div>
        <h2 className="text-2xl font-bold text-text mb-2">Quiz App</h2>
        <p className="text-text-muted mb-8">Choose a category to start</p>
        <div className="grid grid-cols-2 gap-4">
          {Object.keys(QUIZZES).map(cat => (
            <button key={cat} onClick={() => startQuiz(cat)}
              className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-bg hover:border-primary/30 text-text font-semibold cursor-pointer transition-all hover:scale-105">
              {cat}
              <div className="text-xs text-text-muted mt-1">{QUIZZES[cat].length} questions</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  if (done) return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-8 shadow-2xl text-center">
        <div className="text-5xl mb-4">{score >= questions.length * 0.8 ? '🏆' : score >= questions.length * 0.5 ? '👍' : '📚'}</div>
        <h2 className="text-2xl font-bold text-text mb-2">Quiz Complete!</h2>
        <div className="text-4xl font-bold text-primary-light mb-2">{score}/{questions.length}</div>
        <p className="text-text-muted mb-6">{Math.round(score/questions.length*100)}% correct</p>
        {/* Review */}
        <div className="text-left space-y-3 mb-6">
          {questions.map((q, i) => {
            const a = answers[i]
            return (
              <div key={i} className={`p-4 rounded-xl ${a?.correct ? 'bg-success/10' : 'bg-danger/10'}`}>
                <p className="text-sm text-text mb-1"><strong>Q{i+1}:</strong> {q.q}</p>
                <p className={`text-xs ${a?.correct ? 'text-success' : 'text-danger'}`}>
                  Your answer: {a?.selected >= 0 ? q.options[a.selected] : 'No answer'} | Correct: {q.options[q.answer]}
                </p>
              </div>
            )
          })}
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => startQuiz(category)} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white cursor-pointer">Retry</button>
          <button onClick={() => setStarted(false)} className="px-6 py-2.5 rounded-xl bg-bg text-text-muted cursor-pointer hover:bg-bg-light">Categories</button>
        </div>
      </div>
    </div>
  )

  const q = questions[current]

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card backdrop-blur-xl border border-bg rounded-3xl p-8 shadow-2xl">
        {/* Progress */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-text-muted">{category}</span>
          <span className={`text-sm font-bold ${timer <= 10 ? 'text-danger animate-pulse' : 'text-text-muted'}`}>⏱ {timer}s</span>
        </div>
        <div className="w-full h-2 bg-surface rounded-full mb-6">
          <div className="h-2 bg-gradient-to-r from-primary to-secondary rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>

        <div className="text-sm text-text-muted mb-2">Question {current + 1} of {questions.length}</div>
        <h2 className="text-xl font-semibold text-text mb-6">{q.q}</h2>

        <div className="space-y-3 mb-6">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)} disabled={selected !== null}
              className={`w-full text-left px-5 py-4 rounded-xl transition cursor-pointer border
                ${selected === null ? 'bg-surface border-bg hover:bg-bg hover:border-primary/30 text-text' :
                i === q.answer ? 'bg-success/20 border-success text-success' :
                i === selected ? 'bg-danger/20 border-danger text-danger' :
                'bg-surface border-bg text-text-muted opacity-50'}
              `}>
              <span className="font-medium">{String.fromCharCode(65 + i)}.</span> {opt}
            </button>
          ))}
        </div>

        {selected !== null && (
          <button onClick={handleNext} className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold cursor-pointer hover:shadow-lg transition">
            {current + 1 >= questions.length ? 'See Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  )
}
