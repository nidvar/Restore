import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import type {productItemType} from "../../Components/Product/Product.type"
import Button from "../../Components/Button/Button";
import { addItemToBasket } from "../BasketPage/BasketApi";
import { GlobalStateContext } from "../../Context/GlobalStateContext";

import './ProductDetailsPage.css';

function ProductDetailsPage() {
  const context = useContext(GlobalStateContext);
  const params = useParams();
  const [product, setProduct] = useState<productItemType>();
  const [quantity, setQuantity] = useState(1);
  const [success, setSuccess] = useState('');

  const handleAddToBasket = async (id: string | number, quantity: number) => {
    await addItemToBasket(id, quantity); 
    setQuantity(1);
    setSuccess('Product added to cart');
    context?.getBasketData();
  }

  const handleQuantity = (quantity: string, quantityInStock: number) => {
    if(Number(quantity) <= quantityInStock){
      setQuantity(Number(quantity)); 
    }else{
      setQuantity(Number(quantityInStock)); 
    }
    setSuccess('');
  }

  useEffect(()=>{
    const fetchProduct = async ()=>{
      const response = await fetch("https://localhost:5001/api/products/" + params.id)
      const data = await response.json();
      setProduct(data);
    }
    fetchProduct();
  }, [params.id]);

  return (
    <div className="page"> 
      {
        product?
        <div className="product-details-container">
          <img src={product.pictureUrl} className="product-details-image"/>
          <div className="product-details-right-side">
            <h1>{product.name}</h1>
            <p><strong>${product.price/100}</strong></p>
            <div className="product-details-table">
              <div className="product-details-table-fields">
                <p>Name</p>
                <p>Description</p>
                <p>Type</p>
                <p>Brand</p>
                <p>Quantity</p>
              </div>
              <div className="product-details-table-content">
                <p>{product.name}</p>
                <p>{product.description}</p>
                <p>{product.type}</p>
                <p>{product.brand}</p>
                <p>In stock: {product.quantityInStock}</p>
              </div>
            </div>
            <br />
            <div className="add-to-basket-section">
              <input 
                type="number" 
                min={1}
                max={product.quantityInStock}
                className="product-quantity-input" 
                value={quantity} 
                onChange={(e) => {handleQuantity(e.target.value, product.quantityInStock)}}
              />
              <Button buttonText="Add to basket" fn={function(){handleAddToBasket(product.id, quantity)}}></Button>
            </div>
            <br />
            <p>{success}</p>
          </div>
        </div>: null
      }
    </div>
  )
}

export default ProductDetailsPage
