/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import './Pagination.css';

type PaginationType = {
  pgs: number;
  currentPage: number;
  changePage: (page: number | string)=>void;
}

function Pagination({pgs, currentPage, changePage}: PaginationType) {

  const [pages, setPages] = useState<number[]>();

  useEffect(()=>{
    const arr = [];
    for(let i=1; i<=pgs; i++){
      arr.push(i);
    };
    setPages(arr);
  }, [pgs])

  return (
    <div className="pagination-container">
      <ChevronLeft className="pagination-chevron"/>
      {
        pages?.map((item)=>{
          return (
            <div 
              className={item === currentPage? "current-page page-number-container":'page-number-container'} 
              key={item} 
              onClick={function(){changePage(item.toString());}}
            >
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
