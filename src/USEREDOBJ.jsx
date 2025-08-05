import React from 'react'
import { useReducer } from 'react'
const init = {
    firstCounter: 0,
    secondCounter: 100
}
const reducer = (state, action) => {
    switch (action.type) {
        case 'increment1':
            return { ...state, firstCounter: state.firstCounter + action.value }
        case 'decrement1':
            return { ...state, firstCounter: state.firstCounter - action.value }
        case 'increment2':
            return { ...state, secondCounter: state.secondCounter + action.value }
        case 'decrement2':
            return { ...state, secondCounter: state.secondCounter - action.value }
        default:
            return state
    }
}
function USEREDOBJ() {
  
     const [count, dispatch] = useReducer(reducer, init);
    
        return (
            <div>
                <h1>Counter {count.firstCounter}</h1>
                <button onClick={() => dispatch({ type: 'increment1', value: 1 })}>Increnet</button>
                <button onClick={() => dispatch({ type: 'decrement1', value: 1 })}>Decrement</button>
    
                <h1>Counter {count.secondCounter}</h1>
                <button onClick={() => dispatch({ type: 'increment2', value: 5 })}>Increnet</button>
                <button onClick={() => dispatch({ type: 'decrement2', value: 5 })}>Decrement</button>
            </div>
  )
}

export default USEREDOBJ