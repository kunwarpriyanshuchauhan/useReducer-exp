import React, { useReducer } from 'react';

const init = {
  modi: 0,
  rahul: 0,
  yogi: 0,
  aam: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'imodi':
      return { ...state, modi: state.modi + action.value };
    case 'dmodi':
      return { ...state, modi: state.modi - action.value };
    case 'iyogi':
      return { ...state, yogi: state.yogi + action.value };
    case 'dyogi':
      return { ...state, yogi: state.yogi - action.value };
    case 'irahul':
      return { ...state, rahul: state.rahul + action.value };
    case 'drahul':
      return { ...state, rahul: state.rahul - action.value }; // ✅ Fixed
    case 'iaam':
      return { ...state, aam: state.aam + action.value };
    case 'daam':
      return { ...state, aam: state.aam - action.value };
    default:
      return state;
  }
};

function Vote() {
  const [state, dispatch] = useReducer(reducer, init);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>🗳️ Voting Panel</h1>

      <div>
        <img src="https://imgs.search.brave.com/ec3h5NFscJ7adUqhc0kaeHb1YR1Bs46klUXa2bd4FHo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zN2Qx/LnNjZW5lNy5jb20v/aXMvaW1hZ2Uvd2Jj/b2xsYWIvSW5kaWFf/UE1fTmFyZW5kcmFf/TW9kaS0yP3FsdD05/MCZmbXQ9d2VicCZy/ZXNNb2RlPXNoYXJw/Mg" alt="Modi" width="150" />
        <h2>Modi: {state.modi}</h2>
        <button onClick={() => dispatch({ type: 'imodi', value: 1 })}>VOTE Modi</button>
        <button onClick={() => dispatch({ type: 'dmodi', value: 1 })}>UNVOTE Modi</button>
      </div>

      <div>
        <img src="https://imgs.search.brave.com/hcPOQ1VqbZ2tEcf8mpQB9y_jPD86OgE5tEadFWJydbc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzEyLzgy/Lzk3LzEyODI5NzNh/MWUxNTNjZTJmYzE0/YWVlOTZiMDdjOGQ5/LmpwZw" alt="Yogi" width="150" />
        <h2>Yogi: {state.yogi}</h2>
        <button onClick={() => dispatch({ type: 'iyogi', value: 1 })}>VOTE Yogi</button>
        <button onClick={() => dispatch({ type: 'dyogi', value: 1 })}>UNVOTE Yogi</button>
      </div>

      <div>
        <img src="https://imgs.search.brave.com/JW-xHVjPmCdbZK-xmdRaxnr3MzvSvz4BZryYD-y011U/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaW5kaWFuZXhw/cmVzcy5jb20vMjAy/NC8wOS9VbnRpdGxl/ZC1kZXNpZ24tMjAy/NC0wOS0xMFQwNTU5/NTAuMjQwLmpwZz93/PTI3MA" alt="Rahul Gandhi" width="150" />
        <h2>Rahul: {state.rahul}</h2>
        <button onClick={() => dispatch({ type: 'irahul', value: 1 })}>VOTE Rahul</button>
        <button onClick={() => dispatch({ type: 'drahul', value: 1 })}>UNVOTE Rahul</button>
      </div>

      <div>
        <img src="https://imgs.search.brave.com/TQ6SznWfaV3rTJyZ1A1-k5xXgVpfHE1se6DXUAYSYKI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFEaEpMUGZ6Q0wu/anBn" alt="AAP Logo" width="150" />
        <h2>Aam Aadmi Party: {state.aam}</h2>
        <button onClick={() => dispatch({ type: 'iaam', value: 1 })}>VOTE AAP</button>
        <button onClick={() => dispatch({ type: 'daam', value: 1 })}>UNVOTE AAP</button>
      </div>
    </div>
  );
}

export default Vote;
