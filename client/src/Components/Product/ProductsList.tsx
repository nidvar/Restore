/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import type { ProductItemType } from "./Product.type";
import ProductCard from './ProductCard';
import Pagination from "../Pagination/Pagination";

import './ProductsList.css';

type Sort = string;
type PerPage = number;

function ProductList() {
  const [products, setProducts] = useState<ProductItemType[]>();
  const [sort, setSort] = useState<Sort>("");
  const [perPage, setPerPage] = useState<PerPage>(8);
  const [noPgs, setNoPgs] = useState(1);
  const [search, setSearch] = useState<string>("");

  const handleSort = (e: Sort) => {
    setSort(e);
  };

  const handlePagination = (products: ProductItemType[])=>{
    const length = products.length;
    let pages = 1;
    if(length && length > 8){
      pages = Math.ceil(products.length / perPage);
    }
    setNoPgs(pages);
  }

  const searchResults = async () => {
    const url = "https://localhost:5001/api/products/search?searchQuery=" + search + "&" + sort
    const response = await fetch(url);
    const data = await response.json();
    setProducts(data);
  }

  const grabData = async ()=>{
    const response = await fetch("https://localhost:5001/api/products" + "?" + sort);
    const data = await response.json();
    setProducts(data);
    handlePagination(data);
  }

  useEffect(() => {
    if(search == ""){
      grabData();
    }else{
      searchResults();
    }
  }, [sort]);

  useEffect(() => {
    if(products){
      handlePagination(products);
    }
  }, [perPage]);

  return (
    <>
      <br />
      <div>
        <label>
          Sort by:{" "}
          <select
            value={sort}
            onChange={function(e){handleSort(e.target.value as Sort)}}
          >
            <option value=""></option>
            <option value="orderBy=asc">Lowest price</option>
            <option value="orderBy=desc">Highest price</option>
          </select>
        </label>
        <br /><br />
        <div className="flex gap-10">
          <input 
            value={search}
            type="text"
            onChange={function(e){setSearch(e.target.value)}}
          />
          <button className="button" onClick={function(){searchResults()}}>SEARCH</button>
        </div>
        <br />
        <label>
          Results per page:{" "}
          <select
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
          >
            <option value={8}>{8}</option>
            <option value={16}>{16}</option>
            <option value={24}>{24}</option>
          </select>
        </label>
      </div>

      <div className="products-list">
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
      <Pagination pgs={noPgs} currentPage={1}/>
    </>
  )
}

export default ProductList
