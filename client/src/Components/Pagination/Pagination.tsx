import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import './Pagination.css';

function Pagination({pgs, currentPage}: {pgs: number; currentPage: number}) {

  const [pages, setPages] = useState<number[]>();

  useEffect(()=>{
    const arr = [];
    for(let i=1; i<=pgs; i++){
      arr.push(i);
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPages(arr);
  }, [pgs])

  return (
    <div className="pagination-container">
      <ChevronLeft className="pagination-chevron"/>
      {
        pages?.map((item)=>{
          return (
            <div className={item === currentPage? "current-page page-number-container":'page-number-container'} key={item}>
              <p>{item}</p>
            </div>
          )
        })
      }
      <ChevronRight className="pagination-chevron"/>
    </div>
  )
}

export default Pagination
