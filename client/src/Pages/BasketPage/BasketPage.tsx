import { useEffect, useState } from "react";
import type { BasketType, ItemType } from "../../Types";
import { emptyBasket, getBasket } from "./BasketApi";

import Button from "../../Components/Button/Button";

import './BasketPage.css';

function ProductDetailsPage() {
  const [basket, setBasket] = useState<BasketType>();
  const [totalCost, setTotalCost] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const handleEmptyBasket = async () => {
    await emptyBasket();

    setBasket(undefined);
    setTotalCost(0);
    setQuantity(0);
  };

  useEffect(() => {
    const basketData = async () => {
      const data = await getBasket();
      console.log(data);

      let total = 0;
      let quantity = 0;

      if(data && data.items.length > 0){
        data.items.forEach((item: ItemType)=>{
          const cost = (item.price/100) * (item.quantity);
          total = total + cost;
          quantity = quantity + item.quantity;
        })
      }
      setTotalCost(total);
      setQuantity(quantity);
      setBasket(data);
    }
    basketData();
  }, []);

  return (
    <div className="page">
      <h1 className="text-center">Shopping Cart</h1>
      {
        basket && basket?.items.length > 0?
          <div className="shopping-cart-container">
            {
              basket?.items.map((item)=>{
                return (
                  <div key={item.productId} className="shopping-cart-item-container">
                    <img src={item.pictureUrl} />
                    <div className="shopping-cart-description-container">
                      <p>{item.name}</p>
                      <div className="shopping-cart-price-container">
                        <p>${item.price/100}.00 x {item.quantity}</p>
                        <p className="light-blue">${item.price/100 * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                )
              })
            }
            <div className="flex-col gap-10">
              <p>Number of items: {quantity}</p>
              <p>Total cost: {totalCost}</p>
            </div>
            <br />
            <Button buttonText="EMPTY BASKET" fn={function(){handleEmptyBasket()}}></Button>
          </div>:
          <div className="text-center"><br /><p>Your shopping cart is empty</p></div>
      }
    </div>
  )
}

export default ProductDetailsPage
