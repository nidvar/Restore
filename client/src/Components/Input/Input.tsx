import './Input.css';

type InputPropsType = {
  type: string;
  label: string;
  errorMessage: string;
  error: boolean;
  grabData: (e:string)=> void;
  setValue?: string;
  pattern?: string;
  inputMode?: "search" | "email" | "tel" | "text" | "url" | "none" | "numeric" | "decimal" | undefined;
  numericOnly?: boolean;
  maxLength?: number;
}

function Input({type, errorMessage, label, error, grabData, setValue, pattern, inputMode, numericOnly, maxLength}:InputPropsType) {
  return (
    <div className='input-container'>
      <label>{label}</label>
      <input 
        className='input'
        type={type}
        defaultValue={setValue}
        inputMode={inputMode}
        pattern={pattern}
        maxLength={maxLength}
        onChange={function(e){
          if (numericOnly) {
            e.target.value = e.target.value.replace(/\D/g, '');
          }
          grabData(e.target.value);
        }}
      />
      {error?<p className='error-message'>{errorMessage}</p>:null}
    </div>
  )
}

export default Input
