import { useContext, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import Address from "../../Components/Address/Address";
import Payment from "../../Components/Payment/Payment";
import { GlobalStateContext } from "../../Context/GlobalStateContext";

import './CheckoutPage.css';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

function CheckoutPage() {

  const context = useContext(GlobalStateContext);

  const displaySteps = ()=>{
    if(context?.paymentSteps === 0){
      return  <Address />
    }
    if(context?.paymentSteps === 1){
      return  <Payment />
    }
    return (<div>Error</div>)
  }

  useEffect(() => {
    async function checkStripe() {
      try {
        const stripe = await stripePromise;
        console.log("Stripe instance:", stripe);
        if (stripe) {
          console.log("Stripe initialized successfully!");
        } else {
          console.error("Stripe failed to initialize.");
        }
      } catch (error) {
        console.error("Stripe initialization error:", error);
      }
    }
    checkStripe();
  }, []);

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      {displaySteps()}
    </div>
  );
}

export default CheckoutPage;
