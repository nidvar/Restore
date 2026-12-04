import { useEffect, useState } from "react";
import type { ProductItemType } from "./Product.type";
import ProductCard from './ProductCard';
import Pagination from "../Pagination/Pagination";

import './ProductsList.css';

type Sort = "lowest" | "highest" | "default";
type PerPage = number;

function ProductList() {
  const [products, setProducts] = useState<ProductItemType[]>();
  const [sort, setSort] = useState<Sort>("default");
  const [perPage, setPerPage] = useState<PerPage>(8);
  const [noPgs, setNoPgs] = useState(1);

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

  useEffect(() => {
    fetch("https://localhost:5001/api/products")
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setProducts(res);
        handlePagination(res);
      });
  }, []);

  useEffect(() => {
    if(products){
      // eslint-disable-next-line react-hooks/set-state-in-effect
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
            <option value="default"></option>
            <option value="lowest">Lowest price</option>
            <option value="highest">Highest price</option>
          </select>
        </label>
        <br /><br />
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
