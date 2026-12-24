import Payment from "./Components/Payment";
import {createContext, useEffect, useReducer, useState} from "react";
import CURRENCIES from "./Utils/CurrencyUtil";
import {loadUserState, userReducer} from "./Reducers/User";

export const CurrencyContext = createContext("EUR");
export const AmountContext = createContext(0);

function App() {
    const [userState, dispatch] = useReducer(userReducer, loadUserState());

    const [currency, setCurrency] = useState("EUR");
    const [amount, setAmount] = useState(0);

    const updateCurrency = (option) => {
        setCurrency(option);
    }

    const updateAmount = (value) => {
        setAmount(Number(value));
    }

    const saveUser = () => {
        if (userState.username === null || userState.username.trim() === "" || userState.money === null) {
            return;
        }

        dispatch({type: "SET_USER_CREATED", payload: true});
    }

    useEffect(() => {
        if (userState.isUserCreated) {
            localStorage.setItem("userState", JSON.stringify(userState));
        }
    }, [userState]);

    return (
        <>
            <CurrencyContext.Provider value={currency}>
                <AmountContext.Provider value={amount}>
                    <Payment/>
                </AmountContext.Provider>

                <input type="number" onInput={(event) => updateAmount(event.currentTarget.value)}/>

                {!userState.isUserCreated &&
                    <form>
                        <input type="text" placeholder="Enter your username" onChange={(event) => dispatch({
                            type: "SET_USERNAME",
                            payload: event.currentTarget.value
                        })}/>
                        <input type="number" placeholder="Enter your money"
                               onChange={(event) => dispatch({type: "SET_MONEY", payload: event.currentTarget.value})}/>

                        <button type="button" onClick={saveUser}>Kreiraj korisnika</button>
                    </form>}

                <select onChange={(event) => updateCurrency(event.currentTarget.value)}>
                    {Object.keys(CURRENCIES).map((currency) => (
                        <option key={currency} value={currency}>{currency}</option>
                    ))}
                </select>
            </CurrencyContext.Provider>
        </>
    );
}

export default App;
