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

  const [city, setCity] = useState(context?.customer?.address.city ?? '');
  const [state, setState] = useState(context?.customer?.address.state ?? '');
  const [country, setCountry] = useState(context?.customer?.address.country ?? '');
  const [post_code, setPostCode] = useState(context?.customer?.address.post_code ?? '');
  const [line1, setAddressLine1] = useState(context?.customer?.address.line1 ?? '');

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
    if(city == '' || country == '' || state == '' || post_code == ''){
      setAddressError(true);
    }

    if(email == '' || name == '' || phone == '' || city == '' || country == '' || state == '' || post_code == ''){
      return;
    }

    context?.setCustomer({email,name,phone, address: {city, state, post_code, country, line1}});
    context?.setPaymentSteps(1);
  }

  return (
    <div className='checkout-address-container'>
      <Input type="email" label="Email" errorMessage="Email error" error={emailError} grabData={setEmail} setValue={context?.customer?.email} />
      <Input type="text" label="Name" errorMessage="Name error" error={nameError} grabData={setName} setValue={context?.customer?.name} />
      <Input type="text" label="Phone" errorMessage="Phone error" error={phoneError} grabData={setPhone} setValue={context?.customer?.phone} />
      <p>Shipping Address</p>
      <Input type="text" label="City" errorMessage="Address error" error={addressError} grabData={setCity} setValue={context?.customer?.address.city} />
      <Input type="text" label="State" errorMessage="Address error" error={addressError} grabData={setState} setValue={context?.customer?.address.state} />
      <Input type="text" label="Country" errorMessage="Address error" error={addressError} grabData={setCountry} setValue={context?.customer?.address.country} />
      <Input type="text" label="Post code" errorMessage="Address error" error={addressError} grabData={setPostCode} setValue={context?.customer?.address.post_code} />
      <Input type="text" label="Address Line 1" errorMessage="Address error" error={addressError} grabData={setAddressLine1} setValue={context?.customer?.address.line1} />
      <Button buttonText="Continue to payment" fn={handleSubmit}></Button>
    </div>
  )
}

export default Address
