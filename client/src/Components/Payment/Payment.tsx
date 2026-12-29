import { useContext, useState } from 'react';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { payments } from '../../Pages/API/PaymentsAPI';
import { GlobalStateContext } from '../../Context/GlobalStateContext';
import { ArrowLeft } from 'lucide-react';
import { emptyBasket } from '../../Pages/API/BasketApi';
// import { useStripe } from '@stripe/react-stripe-js';

import './Payment.css';

function Payment() {

  const context = useContext(GlobalStateContext);
  // const stripe = useStripe();

  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cvv, setCvv] = useState('');

  const [nameOnCardError, setNameOnCardError] = useState(false);
  const [cardNumberError, setCardNumberError] = useState(false);
  const [expirationDateError, setExpirationDateError] = useState(false);
  const [cvvError, setCvvError] = useState(false);

  const [success, setSuccess] = useState("");

  const handlePayment = async ()=>{
    try {
      const data = await payments();
      if(data.basketId){
        console.log(data);

        // const stripeResult = await stripe?.createConfirmationToken({});

        // const paymentResult = await stripe?.confirmPayment({
        //   clientSecret: data.clientSecret,
        //   confirmParams:{
        //     confirmation_token: confirmationToken.id
        //   }
        // })

        setSuccess("win");
        handleEmptyBasket();
      }else{
        setSuccess("fail");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleEmptyBasket = async () => {
    await emptyBasket();
    context?.getBasketData();
  };

  const handleSubmit = () => {
    setNameOnCardError(nameOnCard === '');
    setCardNumberError(cardNumber === '');
    setExpirationDateError(expirationDate === '');
    setCvvError(cvv === '');
    handlePayment();
  };

  const displayContent = ()=>{
    if(success === "win"){
      return (<div className='text-center mt-10'>Payment Successful</div>)
    }else if(success === "fail"){
      return (<div className='text-center mt-10'>Error</div>)
    }else{
      return (
        <>
          <button className='back-arrow-button' onClick={function(){context?.setPaymentSteps(0)}}><ArrowLeft size={14}/>back</button>
          <Input 
            type="text" 
            label="Name on card" 
            errorMessage="Name error" 
            error={nameOnCardError} 
            grabData={setNameOnCard} 
            inputMode="text" 
          />
          <Input 
            type="text" 
            label="Card number" 
            errorMessage="Card number error" 
            error={cardNumberError} 
            grabData={setCardNumber} 
            numericOnly={true} 
            inputMode='numeric' 
            pattern="[0-9]{3,4}" 
            maxLength={19}
          />
          <Input 
            type="date" 
            label="Expiration Date" 
            errorMessage="Expiration Date error" 
            error={expirationDateError} 
            grabData={setExpirationDate} 
          />
          <Input 
            type="text" 
            label="CVV" 
            errorMessage="CVV error" 
            error={cvvError} 
            grabData={setCvv} 
            numericOnly={true} 
            inputMode='numeric' 
            pattern="[0-9]{3,4}" 
            maxLength={3}
          />
          <Button buttonText="Payment" fn={handleSubmit}></Button>
        </>
      )
    }
  }

  return (
    <div className='checkout-address-container'>
      {displayContent()}
    </div>
  )
}

export default Payment
