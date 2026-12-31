import { useContext, useState } from 'react';
import { CardCvcElement, CardExpiryElement, CardNumberElement, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import type { StripeCardNumberElement } from '@stripe/stripe-js';

import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { payments } from '../../API/PaymentsAPI';
import { emptyBasket } from '../../API/BasketApi';

import { GlobalStateContext } from '../../Context/GlobalStateContext';
import { ArrowLeft } from 'lucide-react';

import './Payment.css';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

function Payment() {

  const context = useContext(GlobalStateContext);

  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNumberElement, setCardNumberElement] = useState<StripeCardNumberElement | null>(null);

  const [nameOnCardError, setNameOnCardError] = useState(false);

  const [success, setSuccess] = useState("");

  function clearBasketCookie() {
    document.cookie = "basketId=; Max-Age=0; Path=/";
  }

  const handlePayment = async ()=>{
    try {
      const data = await payments();
      const stripe = await stripePromise;
      if (typeof data === 'string' || !data.clientSecret || !stripe || !cardNumberElement) {
        console.error('Could not start the payment. Please try again.');
        setSuccess('fail');
        return;
      }

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardNumberElement,
          billing_details: { name: nameOnCard },
        },
      });

      if (result.error || result.paymentIntent?.status !== 'succeeded') {
        const msg = result?.error?.message || "Fail";
        console.error(result.error ?? msg);
        setSuccess(msg);
        return;
      }

      setSuccess('win');
      await grabOrder();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEmptyBasket = async () => {
    await emptyBasket();
    await context?.getBasketData();
    clearBasketCookie();
  };

  const handleSubmit = () => {
    const nameIsEmpty = nameOnCard.trim() === '';
    setNameOnCardError(nameIsEmpty);
    if (!nameIsEmpty) void handlePayment();
  };

  const grabOrder = async () =>{
    const body = {
      shippingAddress: {
        name: context?.customer?.name,
        city: context?.customer?.address.city,
        country: context?.customer?.address.country,
        line1: context?.customer?.address.line1,
        post_code: context?.customer?.address.post_code,
        state: context?.customer?.address.state,
        email: context?.customer?.email
      },
      paymentSummary: {
        last4: 4242,
        brand: 'VISA',
        expMonth: 12,
        expYear: 2030
      }
    }
    try {
      const response = await fetch("https://localhost:5001/api/orders", { 
        method: "POST", 
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      console.log(data);
      await handleEmptyBasket();
    } catch (error) {
      console.error(error);
    }
  }

  const displayContent = ()=>{
    if(success === "win"){
      return (<div className='text-center mt-10'>Payment Successful</div>)
    }else if(success === "fail"){
      return (<div className='text-center mt-10'>Error</div>)
    }else{
      return (
        <div className='flex flex-col gap-10'>
          <button className='back-arrow-button' onClick={function(){context?.setPaymentSteps(0)}}><ArrowLeft size={14}/>back</button>
          <Input 
            type="text" 
            label="Name on card" 
            errorMessage="Name error" 
            error={nameOnCardError} 
            grabData={setNameOnCard} 
            inputMode="text" 
          />
          <div className="input-container">
            <label>Card number</label>
            <CardNumberElement onReady={setCardNumberElement} className='stripe-input' />
          </div>
          <div className='expiry-cvv'>
            <div className="input-container">
              <label>Expiration Date</label>
              <CardExpiryElement className='stripe-input' />
            </div>
            <div className="input-container">
              <label>CVV</label>
              <CardCvcElement className='stripe-input cvv-input' />
            </div>
          </div>
          <div className='flex flex-col gap-10'>
            <p>Success test card: 4242424242424242</p>
            <p>Fail test card: 4000000000009995</p>
          </div>
          <Button buttonText="Payment" fn={handleSubmit}></Button>
        </div>
      )
    }
  }

  return (
    <Elements stripe={stripePromise}>
      <div className='checkout-address-container'>
        {displayContent()}
      </div>
    </Elements>
  )
}

export default Payment
