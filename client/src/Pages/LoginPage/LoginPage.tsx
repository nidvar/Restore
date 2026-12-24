import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { GlobalStateContext } from '../../Context/GlobalStateContext';

import './LoginPage.css';
import { tryCatchFn } from '../../Utils';

function LoginPage() {

  const context = useContext(GlobalStateContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleSubmit = async (e: { preventDefault: () => void; })=>{
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);

    if(email == ''){
      setEmailError(true);
    }
    if(password == ''){
      setPasswordError(true);
    }

    if(email == '' || password == ''){
      return;
    }

    const result = await tryCatchFn("login?useCookies=true", "POST", true, { email: email, password: password });
    if(result && result.success === true){
      navigate('/');
      context?.getUserInfo();
    }else{
      console.log(result);
      setLoginError("Login error");
    }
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
        {
          loginError != ""?
          <div className='mt-10 red'>{loginError}</div>:null
        }
        <div className='mt-10 p-10'>
          Don't have an account? <Link to='/register' className='link'>Register</Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
