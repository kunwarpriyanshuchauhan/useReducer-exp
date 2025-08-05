import React, { useReducer } from 'react';

const initialState =0;

function reducer(state, action) {
  switch (action) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state-1;
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function USERED() {
  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>useReducer Counter</h1>
      <h2>{count}</h2>
      <button onClick={() => dispatch('decrement' )}>-</button>
      <button onClick={() => dispatch('reset' )}>Reset</button>
      <button onClick={() => dispatch( 'increment' )}>+</button>
    </div>
  );
}

export default USERED;
