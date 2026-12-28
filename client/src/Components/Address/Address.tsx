import { useContext, useState } from 'react';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { GlobalStateContext } from '../../Context/GlobalStateContext';

import './Address.css';

function Address() {

  const context = useContext(GlobalStateContext);

  const [email, setEmail] = useState(context?.customer?.email ?? '');
  const [name, setName] = useState(context?.customer?.name ?? '');
  const [phone, setPhone] = useState(context?.customer?.phone ?? '');
  const [address, setAddress] = useState(context?.customer?.address ?? '');

  const [emailError, setEmailError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [phoneError, sePhoneError] = useState(false);
  const [addressError, setAddressError] = useState(false);

  const handleSubmit = ()=>{
    setEmailError(false);
    setNameError(false);
    sePhoneError(false);
    setAddressError(false);

    if(email == ''){
      setEmailError(true);
    }
    if(name == ''){
      setNameError(true);
    }
    if(phone == ''){
      sePhoneError(true);
    }
    if(address == ''){
      setAddressError(true);
    }

    if(email == '' || name == '' || phone == '' || address == ''){
      return;
    }

    context?.setCustomer({email,name,phone,address});
    context?.setPaymentSteps(1);
  }

  return (
    <div className='checkout-address-container'>
      <Input type="email" label="Email" errorMessage="Email error" error={emailError} grabData={setEmail} setValue={context?.customer?.email} />
      <Input type="text" label="Name" errorMessage="Name error" error={nameError} grabData={setName} setValue={context?.customer?.name} />
      <Input type="text" label="Phone" errorMessage="Phone error" error={phoneError} grabData={setPhone} setValue={context?.customer?.phone} />
      <Input type="text" label="Address" errorMessage="Address error" error={addressError} grabData={setAddress} setValue={context?.customer?.address} />
      <Button buttonText="Continue to payment" fn={handleSubmit}></Button>
    </div>
  )
}

export default Address
