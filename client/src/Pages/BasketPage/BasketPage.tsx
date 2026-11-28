import { useEffect, useState } from "react";
import type { BasketType } from "../../Types";
import { emptyBasket, getBasket } from "./BasketApi";

import './BasketPage.css';
import Button from "../../Components/Button/Button";

function ProductDetailsPage() {
  const [basket, setBasket] = useState<BasketType>();

  useEffect(() => {
    const basketData = async () => {
      const data = await getBasket();
      console.log(data)
      setBasket(data);
    }
    basketData();
  }, []);

  return (
    <div className="page">
      <h1>Basket Page</h1>
      {
        basket && basket?.items.length > 0?
          <div className="shopping-cart-container">
            {
              basket?.items.map((item)=>{
                return (
                  <div key={item.productId} className="shopping-cart-item">
                    <img src={item.pictureUrl} />
                    <div>
                      <p>{item.name}</p>
                      <p>${item.price/100}.00</p>
                    </div>
                  </div>
                )
              })
            }
            <Button buttonText="EMPTY BASKET" fn={function(){emptyBasket()}}></Button>
          </div>:
          <div><p>Your shopping cart is empty</p></div>
      }
    </div>
  )
}

export default ProductDetailsPage
