/* eslint-disable react-hooks/set-state-in-effect */
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import './Pagination.css';

type PaginationType = {
  pgs: number;
  currentPage: number;
  changePage: (page: number | string)=>void;
}

function Pagination({pgs, currentPage, changePage}: PaginationType) {

  const back = ()=>{
    if(currentPage > 1){
      changePage((currentPage - 1).toString());
    }
  }

  const forward = ()=>{
    if(currentPage === 1){
      changePage((currentPage + 2).toString());
    }
    if(currentPage < pgs && currentPage > 1){
      changePage((currentPage + 1).toString());
    }
  }

  const start = ()=>{
    changePage("1");
  }

  const end = ()=>{
    changePage(pgs);
  }

  const displayFirstNumber = ()=>{
    const displayFrstNum = ()=>{
      if(currentPage === pgs){
        return (currentPage - 2);
      }else if(currentPage === 1){
        return (currentPage);
      }else if(currentPage < pgs && currentPage > 1){
        return (currentPage - 1);
      }
    }
    return (
      <button 
        className={currentPage === 1? "current-page page-number-container":'page-number-container'} 
        onClick={back}
      >
        {displayFrstNum()}
      </button>
    )
  }

  const displayMiddleNumber = ()=>{
    const displayMidNum = ()=>{
      if(currentPage === pgs){
        return (currentPage - 1);
      }else if(currentPage === 1){
        return (currentPage + 1);
      }else if(currentPage < pgs && currentPage > 1){
        return (currentPage);
      }
    }
    return (
      <button 
        className={currentPage === 1 || currentPage === pgs? "page-number-container":'current-page page-number-container'} 
        onClick={function(){
          if(currentPage === 1){
            changePage((currentPage + 1).toString());
          }
          if(currentPage === pgs){
            changePage((currentPage - 1).toString());
          }
        }}
      >
        {displayMidNum()}
      </button>
    )
  }

  const displayLastNumber = ()=>{
    const displayLstNum = ()=>{
      if(currentPage === pgs){
        return (currentPage);
      }else if(currentPage === 1){
        return (currentPage + 2);
      }else if(currentPage < pgs && currentPage > 1){
        return (currentPage + 1);
      }
    }
    return (
      <button 
        className={currentPage === pgs? "current-page page-number-container":'page-number-container'} 
        onClick={forward}
      >
        {displayLstNum()}
      </button>
    )
  }

  const displayPages = ()=>{
      if(pgs === 1 || pgs === 0){
        return (
          <div className='current-page page-number-container' >
            1
          </div>
        )
      }else{
        return (
          <div className="flex gap-10">
            {displayFirstNumber()}
            {displayMiddleNumber()}
            {displayLastNumber()}
            {
              pgs > 3 && currentPage != pgs?
                <div className={'page-number-container'}>
                  <p>...</p>
                </div>:
                null
            }
          </div>
        )
      }
  }

  return (
    <div className="pagination-container">
      <ChevronsLeft className="pagination-chevron" onClick={start} strokeWidth={1} />
      <ChevronLeft className="pagination-chevron" onClick={back} strokeWidth={1} />
      {displayPages()}
      <ChevronRight className="pagination-chevron" onClick={forward} strokeWidth={1} />
      <ChevronsRight className="pagination-chevron" onClick={end} strokeWidth={1} />
    </div>
  )
}

export default Pagination
