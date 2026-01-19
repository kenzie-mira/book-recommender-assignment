import { useReducer } from "react";

const initialState = {
  tasks: [],
  inputValue: "",
  loading: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_INPUT":
      return {
        ...state,
        inputValue: action.payload,
      };

    case "ADD_TASK": {
      if (state.inputValue.trim() === "") return state;
      const newTask = {
        id: Date.now(),
        text: state.inputValue,
        completed: false,
      };

      return {
        ...state,
        tasks: [...state.tasks, newTask],
        inputValue: "",
      };
    }

    case "TOGGLE_COMPLETION": {
      return {
        ...state,
        tasks: state.tasks.map((task) => {
          return task.id === action.payload
            ? { ...task, completed: !task.completed }
            : {};
        }),
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }
    default:
      return state;
  }
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  console.log(state);

  return (
    <>
      <div>
        <h2>Task Tracker</h2>

        <div className="inputWrapper">
          <input
            value={state.inputValue}
            onChange={(e) =>
              dispatch({ type: "SET_INPUT", payload: e.target.value })
            }
          />
          <button onClick={() => dispatch({ type: "ADD_TASK" })}>
            Add Task
          </button>
        </div>

        <ul>
          {state.tasks?.map((task) => (
            <li data-completed={task.completed} key={task.id}>
              {" "}
              {task.text}
              <input
                onChange={() =>
                  dispatch({
                    type: "TOGGLE_COMPLETION",
                    payload: task.id,
                  })
                }
                type="checkbox"
              />
              <button
                onClick={() =>
                  dispatch({ type: "DELETE_TASK", payload: task.id })
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default UseReducer;
