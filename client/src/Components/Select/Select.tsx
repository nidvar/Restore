import { useState } from 'react';
import './Select.css';

type SelectComponentType = {
  selectItems: string[];
  selectKeyValue: string[];
  grabSelectOption: (e: string)=> void;
}

function Select({ selectItems, grabSelectOption, selectKeyValue }: SelectComponentType ) {
  const [value, setValue] = useState('');
  return (
    <>
      <select
        className='select-component'
        value={value}
        onChange={function (e) { setValue(e.target.value); grabSelectOption(e.target.value) }}
      >
        {
          selectItems.map((item, index) => {
            return (
              <div key={index}>
              {
                item === ""?
                  <option value="" className="blank-option"></option>:
                  <option value={selectKeyValue[index]} className="blank-option">{item}</option>
              }
              
              </div>
            )
          })
        }
      </select>
    </>
  )
}

export default Select
