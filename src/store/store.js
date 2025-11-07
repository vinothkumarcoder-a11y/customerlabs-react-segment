import { createStore } from "redux";

// Reducer
const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
    console.log('counterReducer',action);
    
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    default:
      return state;
  }
}

// Create store
const store = createStore(counterReducer);
export default store;
