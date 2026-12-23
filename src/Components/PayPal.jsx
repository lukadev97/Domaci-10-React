import {useContext} from "react";
import {AmountContext, CurrencyContext} from "../App";
import CURRENCIES from "../Utils/CurrencyUtil";

const PayPal = () => {
    const currency = useContext(CurrencyContext);
    const amount = useContext(AmountContext);

    return (
        <>
            <p>{amount} {currency} iznosi {amount * CURRENCIES[currency]} RSD</p>
            <p>{amount}</p>
            <p></p>
        </>
    );
}

export default PayPal;