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
      <div 
        className={currentPage === 1? "current-page page-number-container":'page-number-container'} 
        onClick={back}
      >
        <p>{displayFrstNum()}</p>
      </div>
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
      <div 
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
        <p>{displayMidNum()}</p>
      </div>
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
      <div 
        className={currentPage === pgs? "current-page page-number-container":'page-number-container'} 
        onClick={forward}
      >
        <p>{displayLstNum()}</p>
      </div>
    )
  }

  const displayPages = ()=>{
      if(pgs === 1 || pgs === 0){
        return (
          <div className="flex gap-10">
            <div className='current-page page-number-container' >
              <p>1</p>
            </div>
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
      <ChevronsLeft className="pagination-chevron" onClick={start} />
      <ChevronLeft className="pagination-chevron" onClick={back} />
      {displayPages()}
      <ChevronRight className="pagination-chevron" onClick={forward} />
      <ChevronsRight className="pagination-chevron" onClick={end} />
    </div>
  )
}

export default Pagination
