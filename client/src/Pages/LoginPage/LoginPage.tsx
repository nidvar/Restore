import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';

import './LoginPage.css';
import { GlobalStateContext } from '../../Context/GlobalStateContext';

function LoginPage() {

  const context = useContext(GlobalStateContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const handleSubmit = async (e: { preventDefault: () => void; })=>{
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);
    console.log(email);
    console.log(password);

    if(email == ''){
      setEmailError(true);
    }
    if(password == ''){
      setPasswordError(true);
    }

    const response = await fetch(`https://localhost:5001/api/login?useCookies=true`,{
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
    });
    const data = await response.json();
    console.log(data);
    return data;
  }

  useEffect(()=>{
    if(context?.user?.email){
      navigate('/')
    }
  }, [context?.user?.email, navigate])

  return (
    <div className='page'>
      <div className='page-container'>
        <h1>Login</h1>
        <form className='login-form' onSubmit={handleSubmit}>
          <Input type="email" label="Email" errorMessage="Email error" error={emailError} grabData={setEmail} />
          <Input type="password" label="Password" errorMessage="Field cannot be empty" error={passwordError} grabData={setPassword} />
          <Button buttonText="Login" fn={function(){}}></Button>
        </form>
        <div className='mt-10 p-10'>
          Don't have an account? <Link to='/register' className='link'>Register</Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
