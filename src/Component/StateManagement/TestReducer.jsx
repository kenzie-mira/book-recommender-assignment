import { useReducer } from "react";

const initialState = {
  balance: 1000,
  inputAmount: 0,
  loading: false,
};

const TestReducer = ()=>{

    const reducer = (state, action)=>{
        switch(action.type){

        case "COLLECT_AMOUNT":
            return{
                ...state,
                inputAmount : action.payload,
                
            } ;
            
        case "WITHDRAW":
            return{
                ...state,
                balance: state.balance - state.inputAmount,
                
            };

        case "DEPOSIT":
            return {
              ...state,
              balance: state.balance + state.inputAmount,
              
            };
        default: return state;
        }
    }

    const Amount = (e)=>{
        dispatch({
          type: "COLLECT_AMOUNT",
          payload: Number(e.target.value),
          
        });
    }

    const Deposit =(e)=>{
        dispatch({ type: "DEPOSIT" })
        
    }

    const Withdraw = ()=>{
            dispatch({ type: "WITHDRAW" })
           
    }

    const [state, dispatch] = useReducer(reducer, initialState);
    return(
        <>
            <h1>Bank Balance:{state.balance}</h1>
            <input type="text" placeholder="amount" onChange={Amount} />
            <button onClick={Deposit}>Deposit</button>
            <button onClick={Withdraw}>Withraw</button>
        </>
    )
};

export default TestReducer;