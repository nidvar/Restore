import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../Components/Button/Button';
import Input from '../../Components/Input/Input';
import { GlobalStateContext } from '../../Context/GlobalStateContext';
import { tryCatchFn } from '../../Utils';

import './RegisterPage.css';

function RegisterPage() {

  const context = useContext(GlobalStateContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [confirmPwdError, setConfirmPwdError] = useState(false);

  const [regStatus, setRegStatus] = useState(false);
  const [registerError, setRegisterError] = useState("");

  const register = async ()=>{
    const result = await tryCatchFn("account/register", "POST", true, {email: email, password: password});
    console.log(result);
    if(result.success === true){
      setRegStatus(true);
    }else{
      console.log(result);
      if(result.errors){
        if(result.errors.DuplicateEmail){
          setRegisterError(result.errors.DuplicateEmail[0])
        }
      }else{
        setRegisterError(result.title);
      }
    }
  }

  const handleSubmit = (e: { preventDefault: () => void; })=>{
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);
    setConfirmPwdError(false);

    if(email == ''){
      setEmailError(true);
    }
    if(password == ''){
      setPasswordError(true);
    }
    if(password != confirmPwd){
      setConfirmPwdError(true);
    }

    if(passwordError || emailError || confirmPwdError){
      return;
    }

    register();
  }

  useEffect(()=>{
    if(context?.user?.email){
      navigate('/')
    }
  }, [context?.user?.email, navigate])

  return (
    <div className='page'>
      <div className='page-container'>
        <h1>Register</h1>
        {
          regStatus?
          <div className='text-center flex-col gap-10 mt-10'>
            <p>Registration complete</p>
            <p>Go to <Link to='/login' className='link'>Login</Link> page</p>
          </div>:
          <>
            <form className='register-form' onSubmit={handleSubmit}>
              <Input type="email" label="Email" errorMessage="Field cannot be empty" error={emailError} grabData={setEmail} />
              <Input type="password" label="Password" errorMessage="Field cannot be empty" error={passwordError} grabData={setPassword} />
              <Input type="password" label="Confirm password" errorMessage="Passwords do not match" error={confirmPwdError} grabData={setConfirmPwd} />
              <Button buttonText="Register" fn={function(){}}></Button>
            </form>
            {
              registerError != ""?
              <div className='mt-10 red'>{registerError}</div>:null
            }
            <div className='mt-10 p-10'>
              Already have an account? <Link to='/login' className='link'>Login</Link>
            </div>
          </>
        }
      </div>
    </div>
  )
}

export default RegisterPage
