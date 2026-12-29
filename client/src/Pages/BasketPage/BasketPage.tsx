import { useContext, useEffect } from "react";
import { Link } from "react-router";
import { GlobalStateContext } from "../../Context/GlobalStateContext";
import { addItemToBasket, emptyBasket, removeItemFromBasket } from "../../API/BasketApi";
import Button from "../../Components/Button/Button";

import './BasketPage.css';

function ProductDetailsPage() {
  const context = useContext(GlobalStateContext);

  const handleEmptyBasket = async () => {
    await emptyBasket();
    context?.getBasketData();
  };

  const handleRemoveItem = async (id: string | number, quantity: number) => {
    await removeItemFromBasket(id, quantity);
    context?.getBasketData();
  }

  const handleAddToBasket = async (id: string | number, quantity: number) => {
    await addItemToBasket(id, quantity); 
    context?.getBasketData();
  }

  useEffect(()=>{
    context?.getBasketData();
  }, []);

  return (
    <div className="page">
      {
        context?.globalBasket && context?.globalBasket?.items.length > 0?
          <div className="shopping-cart-container">
            <div>
              {
                context?.globalBasket?.items.map((item)=>{
                  return (
                    <div key={item.productId} className="shopping-cart-item-container items-list-container">
                      <div className="flex flex-center">
                        <img src={item.pictureUrl} />
                        <div className="shopping-cart-description-container">
                          <p>{item.name}</p>
                          <div className="shopping-cart-price-container">
                            <p>${(item.price/100).toFixed(2)} x {item.quantity}</p>
                            <p className="light-blue">${(item.price/100 * item.quantity).toFixed(2)}</p>
                          </div>
                          <div className="plus-minus-container">
                            <button onClick={function(){handleRemoveItem(item.productId, 1)}}>-</button>
                            {item.quantity}
                            <button onClick={function(){handleAddToBasket(item.productId, 1)}}>+</button>
                          </div>
                        </div>
                      </div>
                      <div className="delete-cart-item" onClick={function(){handleRemoveItem(item.productId, item.quantity)}}>X</div>
                    </div>
                  )
                })
              }
              <br />
              <Button buttonText="EMPTY BASKET" fn={function(){handleEmptyBasket()}}></Button>
            </div>
            <div className="shopping-cart-item-container order-summary-container">
              <div className="flex-col gap-10">
                <p><strong>Order Summary:</strong></p>
                <div className="flex-col gap-10">
                  <p>Number of items: <strong>{context?.quantity}</strong></p>
                  <p>Total cost: <strong>${context?.totalCost}</strong></p>
                </div>
              </div>
              <Link to='/checkout' className="button">Proceed to checkout</Link>
            </div>
          </div>:
          <div className="text-center"><br /><p>Your shopping cart is empty</p></div>
      }
    </div>
  )
}

export default ProductDetailsPage;