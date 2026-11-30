import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { BasketType, ItemType } from "../Types";
import { GlobalStateContext } from "./GlobalStateContext";
import { getBasket } from "../Pages/BasketPage/BasketApi";

type GlobalStateProviderProps = {
  children: ReactNode;
};

export function GlobalStateProvider({ children }: GlobalStateProviderProps) {
  const [globalBasket, setGlobalBasket] = useState<BasketType>();
  const [totalCost, setTotalCost] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const getBasketData = async () => {
    console.log("getting data")
    const data = await getBasket();
    let total = 0;
    let quantity = 0;
    if(data && data.items.length > 0){
      data.items.forEach((item: ItemType)=>{
        const cost = (item.price/100) * (item.quantity);
        total = total + cost;
        quantity = quantity + item.quantity;
      })
    }
    setGlobalBasket(data);
    setTotalCost(total);
    setQuantity(quantity);
  }

  useEffect(()=>{
    const fn = async ()=>{
      getBasketData();
    }
    fn();
  }, []);
  
  return (
    <GlobalStateContext.Provider value={{ globalBasket, setGlobalBasket, totalCost, quantity, getBasketData }}>
      {children}
    </GlobalStateContext.Provider>
  );
}