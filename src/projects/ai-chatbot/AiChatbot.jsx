import { useState, useRef, useEffect } from 'react'
import { FiSend, FiKey } from 'react-icons/fi'

const responses = {
  greetings: { patterns: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy'], replies: ['Hello! 👋 How can I help you today?', 'Hi there! What would you like to talk about?', 'Hey! Nice to see you. What\'s on your mind?'] },
  name: { patterns: ['your name', 'who are you', 'what are you'], replies: ['I\'m Semi-Bot, your friendly AI assistant! 🤖', 'You can call me Semi-Bot. I\'m here to help!'] },
  howAreYou: { patterns: ['how are you', 'how do you do', 'how\'s it going'], replies: ['I\'m doing great, thanks for asking! 😊', 'Running smoothly! How about you?'] },
  joke: { patterns: ['tell me a joke', 'joke', 'funny', 'make me laugh'], replies: ['Why do programmers prefer dark mode? Because light attracts bugs! 🐛', 'Why did the developer go broke? Because he used up all his cache! 💸', 'What\'s a programmer\'s favorite hangout? Foo Bar! 🍻'] },
  time: { patterns: ['what time', 'current time', 'time now'], replies: () => [`It's currently ${new Date().toLocaleTimeString()} ⏰`] },
  date: { patterns: ['what date', 'today\'s date', 'what day'], replies: () => [`Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 📅`] },
  help: { patterns: ['help', 'what can you do', 'features'], replies: ['I can chat about many topics! Try asking me: jokes, time, date, math, weather info, fun facts, or just have a conversation! 💬'] },
  thanks: { patterns: ['thank', 'thanks', 'appreciate'], replies: ['You\'re welcome! 😊', 'Happy to help!', 'Anytime! 🙌'] },
  bye: { patterns: ['bye', 'goodbye', 'see you', 'later'], replies: ['Goodbye! Have a great day! 👋', 'See you later! Take care! 😊'] },
  fact: { patterns: ['fact', 'interesting', 'tell me something'], replies: ['Did you know? Honey never spoils! 🍯', 'Fun fact: Octopuses have three hearts! 🐙', 'A group of flamingos is called a "flamboyance"! 🦩'] },
  math: { patterns: ['calculate', 'math', 'what is', 'compute'], replies: ['I love math! Try asking something like "what is 2+2" 🔢'] },
}

const getLocalReply = (input) => {
  const lower = input.toLowerCase()
  const mathMatch = lower.match(/(?:what is|calculate|compute)\s*([\d+\-*/.()\s]+)/)
  if (mathMatch) {
    try { const r = Function('"use strict"; return (' + mathMatch[1] + ')')(); return `The answer is ${r} 🧮` }
    catch { return 'I couldn\'t compute that. Please check the expression.' }
  }
  for (const cat of Object.values(responses)) {
    if (cat.patterns.some(p => lower.includes(p))) {
      const replies = typeof cat.replies === 'function' ? cat.replies() : cat.replies
      return replies[Math.floor(Math.random() * replies.length)]
    }
  }
  const fallback = ['That\'s interesting! Tell me more. 🤔', 'Hmm, I\'m not sure about that. Can you try rephrasing?', 'I\'m still learning! Try asking me about jokes, facts, or math 😊']
  return fallback[Math.floor(Math.random() * fallback.length)]
}

export default function AiChatbot() {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hello! 👋 I\'m Semi-Bot. Enter an API Key for real AI responses, or just chat with my local rules!' }])
  const [input, setInput] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [showKeyInput, setShowKeyInput] = useState(false)
  const [typing, setTyping] = useState(false)
  const chatRef = useRef(null)

  useEffect(() => { chatRef.current?.scrollTo(0, chatRef.current.scrollHeight) }, [messages, typing])

  const fetchGeminiReply = async (userMsg) => {
    try {
      // Very simple prompt for Gemini API
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: userMsg }] }] })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error.message)
      return data.candidates[0].content.parts[0].text
    } catch (err) {
      return `API Error: ${err.message}. (Falling back to local rules)`
    }
  }

  const send = async () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages(p => [...p, { role: 'user', text: userMsg }])
    setInput(''); setTyping(true)
    
    if (apiKey) {
      const reply = await fetchGeminiReply(userMsg)
      setMessages(p => [...p, { role: 'bot', text: reply }])
      setTyping(false)
    } else {
      setTimeout(() => {
        setMessages(p => [...p, { role: 'bot', text: getLocalReply(userMsg) }])
        setTyping(false)
      }, 500 + Math.random() * 1000)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface-card border border-bg rounded-3xl overflow-hidden shadow-xl flex flex-col" style={{ height: 'calc(100vh - 160px)' }}>
        {/* Header */}
        <div className="px-6 py-4 bg-primary/10 border-b border-bg/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">🤖</div>
            <div>
              <h3 className="font-semibold text-text">Semi-Bot</h3>
              <p className="text-xs text-success">{apiKey ? '● AI Powered' : '● Rule Based'}</p>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowKeyInput(!showKeyInput)} className="p-2 rounded-full hover:bg-black/5 text-text-muted transition cursor-pointer" title="Set Gemini API Key">
              <FiKey className="w-5 h-5" />
            </button>
            {showKeyInput && (
              <div className="absolute top-12 right-0 bg-surface-card border border-bg shadow-xl p-4 rounded-xl w-64 z-10">
                <p className="text-xs font-semibold mb-2 text-text">Gemini API Key (Optional)</p>
                <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="AIzaSy..." className="w-full px-3 py-2 border border-bg rounded-lg text-sm mb-2" />
                <button onClick={() => setShowKeyInput(false)} className="w-full py-1.5 bg-primary text-white rounded-lg text-sm cursor-pointer">Save</button>
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-primary text-white rounded-br-md' : 'bg-surface-card text-text border border-bg rounded-bl-md'}`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-surface-card border border-bg px-4 py-4 rounded-2xl rounded-bl-md shadow-sm">
                <div className="flex gap-1"><span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" /><span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} /><span className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} /></div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-bg bg-surface-card">
          <div className="flex gap-3">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message..." className="flex-1 px-4 py-3 bg-surface border border-bg rounded-xl text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50" />
            <button onClick={send} className="px-5 py-3 rounded-xl bg-primary text-white cursor-pointer hover:bg-primary-dark shadow-md transition flex items-center justify-center">
              <FiSend className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
