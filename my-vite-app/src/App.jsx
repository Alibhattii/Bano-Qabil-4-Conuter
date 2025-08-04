import { useState } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState(0)

  function increment() {
    setNumber(number + 1)
  }

  function decrement() {
    if (number === 0) return
    setNumber(number - 1)
  }

  function increment5() {
    setNumber(number + 5)
  }

  function decrement5() {
    if (number < 5) {
      setNumber(0)
    } else {
      setNumber(number - 5)
    }
  }

  function reset() {
    setNumber(0)
  }

  return (
    <div className="app">
      <h1>Counter App</h1>
      <div className="counter-display">
        <h2>Count: {number}</h2>
      </div>
      <div className="button-container">
        <button onClick={increment} className="btn">Increment</button>
        <button onClick={decrement} className="btn">Decrement</button>
        <button onClick={increment5} className="btn">Increment By 5</button>
        <button onClick={decrement5} className="btn">Decrement By 5</button>
        <button onClick={reset} className="btn reset">Reset</button>
      </div>
    </div>
  )
}

export default App
