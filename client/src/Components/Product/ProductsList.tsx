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
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState("1");

  const handleSort = (e: Sort) => {
    setSort(e);
  };

  const returnParams = ()=>{
    return new URLSearchParams({
      orderBy: sort,
      perPage: perPage.toString(),
      currentPage: currentPage,
      searchQuery: search,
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
  }, [sort, perPage, currentPage]);

  useEffect(() => {
    if(products){
      setNoPgs(Math.ceil(totalItems/perPage));
    }
  }, [perPage, totalItems]);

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
            <option value="asc">Lowest price</option>
            <option value="desc">Highest price</option>
          </select>
        </label>
        <br /><br />
        <div className="flex gap-10">
          <input 
            value={search}
            type="text"
            onChange={function(e){setSearch(e.target.value)}}
          />
          <button className="button" onClick={function(){grabData()}}>SEARCH</button>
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
      <Pagination pgs={noPgs} currentPage={Number(currentPage)} changePage={changePage} />
    </>
  )
}

export default ProductList
