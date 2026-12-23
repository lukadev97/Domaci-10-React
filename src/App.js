import Payment from "./Components/Payment";
import {createContext, useState} from "react";
import CURRENCIES from "./Utils/CurrencyUtil";

export const CurrencyContext = createContext("EUR");
export const AmountContext = createContext(0);

function App() {
    const [currency, setCurrency] = useState("EUR");
    const [amount, setAmount] = useState(0);

    const updateCurrency = (option) => {
        setCurrency(option);
    }

    const updateAmount = (value) => {
        setAmount(Number(value));
    }

    return (
        <>
            <CurrencyContext.Provider value={currency}>
                <AmountContext.Provider value={amount}>
                    <Payment/>
                </AmountContext.Provider>

                <input type="number" onInput={(event) => updateAmount(event.currentTarget.value)}/>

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
