import { useEffect, useReducer, useRef, useState } from "react";

const ReducerUse = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();
        console.log(data);

        setIsLoading(false);
        setData(data);
      } catch (error) {
        setIsLoading(false);
        setErr(error);
      }
    };

    fetchData();
  }, []);

  const reducer = (state, action) => {
    switch (action.type) {
      case "DEPOSIT":
        return { ...state, balance: state.balance + action.amount };
      case "WITHDRAW":
        return { ...state, balance: state.balance - action.amount };
      default:
        return state;
    }
  };

  const [dataState, dispatch] = useReducer(reducer, {
    balance: 100,
  });
  return (
    <>
      <div>
        {isLoading && <div> isLoading....</div>}
        {!isLoading && !!data && (
          <ul>
            {data?.map((datum) => (
              <li key={datum.id}>{datum.name}</li>
            ))}
          </ul>
        )}
        {err && <div>{err.message}</div>}
      </div>

      <div>
        <h1>Bank Balance: {dataState.balance}</h1>
        <div>
          <button
            style={{ border: "1px solid red" }}
            onClick={() => dispatch({ type: "DEPOSIT", amount: 10 })}
          >
            Deposite 10 naira
          </button>
        </div>

        <div>
          <button
            style={{ border: "1px solid red" }}
            onClick={() => dispatch({ type: "WITHDRAW", amount: 10 })}
          >
            Withdraw 10 naira
          </button>
        </div>
      </div>
    </>
  );
};

export default ReducerUse;
