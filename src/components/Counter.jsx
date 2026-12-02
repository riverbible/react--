import React, { useReducer } from 'react'

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 }
    case "decrement":
      return { count: state.count - 1 }
    case "reset":
      return { count: 0 }
  }
}

const Counter = () => {
  const initalState = { count: 0 }
  const [state, dispatch] = useReducer(reducer, initalState);


  return (
    <div>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>reset</button>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
    </div>
  )
}

export default Counter
