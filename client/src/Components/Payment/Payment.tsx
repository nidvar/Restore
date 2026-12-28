import { useContext, useState } from 'react';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { payments } from '../../Pages/API/PaymentsAPI';
import { GlobalStateContext } from '../../Context/GlobalStateContext';
import { ArrowLeft } from 'lucide-react';

import './Payment.css';

function Payment() {

  const context = useContext(GlobalStateContext);

  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cvv, setCvv] = useState('');

  const [nameOnCardError, setNameOnCardError] = useState(false);
  const [cardNumberError, setCardNumberError] = useState(false);
  const [expirationDateError, setExpirationDateError] = useState(false);
  const [cvvError, setCvvError] = useState(false);

  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    setNameOnCardError(nameOnCard === '');
    setCardNumberError(cardNumber === '');
    setExpirationDateError(expirationDate === '');
    setCvvError(cvv === '');
    const data = await payments();
    console.log(data.basketId);
    if(data.basketId){
      setSuccess("win")
    }else{
      setSuccess("fail")
    }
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
          <Input type="text" label="Name on card" errorMessage="Name error" error={nameOnCardError} grabData={setNameOnCard} />
          <Input type="number" label="Card number" errorMessage="Card number error" error={cardNumberError} grabData={setCardNumber} />
          <Input type="date" label="Expiration Date" errorMessage="Expiration Date error" error={expirationDateError} grabData={setExpirationDate} />
          <Input type="number" label="CVV" errorMessage="CVV error" error={cvvError} grabData={setCvv} />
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
