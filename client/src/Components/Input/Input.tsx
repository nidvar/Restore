import './Input.css';

type InputPropsType = {
  type: string;
  label: string;
  errorMessage: string;
  error: boolean;
  grabData: (e:string)=> void;
  setValue?: string;
}

function Input({type, errorMessage, label, error, grabData, setValue}:InputPropsType) {
  return (
    <div className='input-container'>
        <label>{label}</label>
        <input 
          className='input'
          type={type}
          defaultValue={setValue}
          onChange={function(e){grabData(e.target.value)}}
        />
        {error?<p className='error-message'>{errorMessage}</p>:null}
    </div>
  )
}

export default Input
