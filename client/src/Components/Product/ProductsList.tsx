/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import type { ProductItemType } from "./Product.type";
import ProductCard from './ProductCard';
import Pagination from "../Pagination/Pagination";

import './ProductsList.css';
import Select from "../Select/Select";
import { Search } from "lucide-react";

type Sort = string;
type Type = string;
type PerPage = number;

function ProductList() {
  const [products, setProducts] = useState<ProductItemType[]>();
  const [sort, setSort] = useState<Sort>("");
  const [type, setType] = useState<Type>("");
  const [perPage, setPerPage] = useState<PerPage>(8);
  const [noPgs, setNoPgs] = useState(1);
  const [search, setSearch] = useState<string>("");
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState("1");

  const returnParams = ()=>{
    return new URLSearchParams({
      orderBy: sort,
      perPage: perPage.toString(),
      currentPage: currentPage,
      searchQuery: search,
      type: type
    });
  }

  const grabData = async () => {
    const url = `https://localhost:5001/api/products?${returnParams()}`;
    const response = await fetch(url);
    const data = await response.json();

    setProducts(data.products);
    setTotalItems(data.totalItems);
    setNoPgs(Math.ceil(data.totalItems/perPage));
  };

  const changePage = (page:number | string)=>{
    setCurrentPage(page.toString());
  }

  useEffect(() => {
    grabData();
  }, [sort, perPage, currentPage, type]);

  useEffect(() => {
    if(products){
      setNoPgs(Math.ceil(totalItems/perPage));
    }
  }, [perPage, totalItems]);

  useEffect(() => {
    setCurrentPage("1");
  }, [type, perPage]);

  return (
    <>
      <br />
      <div>
        <div className="search-container">
          <form
            className="search-container"
            onSubmit={(e) => {
              e.preventDefault();
              grabData();
            }}
          >
          <input 
            value={search}
            type="text"
            onChange={function(e){setSearch(e.target.value)}}
          />
          <div className="search-icon-container">
            <button onClick={function(){grabData(); setCurrentPage("1")}}><Search size={16} /></button>
          </div>
          </form>
        </div>
        <br />
      </div>
      <div className="products-list">
        <div className="filter-container">
          <label>Sort:</label>
          <Select 
            selectItems={["Lowest price", "Highest price" ]} 
            selectKeyValue={["asc", "desc" ]} 
            grabSelectOption={function(e){setSort(e)}} 
          />
          <label>Type:</label>
          <Select 
            selectItems={["All", "Boards", "Hats", "Gloves", "Boots"]} 
            selectKeyValue={["", "board", "hat", "glove", "boot"]} 
            grabSelectOption={function(e){setType(e); setCurrentPage("1");}} 
          />
          <label>Show: </label>
          <Select 
            selectItems={["8", "16", "24"]} 
            selectKeyValue={["8", "16", "24"]} 
            grabSelectOption={function(e){setPerPage(Number(e))}} 
          />
        </div>
        {
          products ?
            <>
              {products.map((item: ProductItemType) => {
                return (
                  <ProductCard productItem={item} key={item.id} />
                )
              })}
            </> : null
        }
      </div>
      <Pagination pgs={noPgs} currentPage={Number(currentPage)} changePage={changePage} />
    </>
  )
}

export default ProductList
