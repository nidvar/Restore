import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { BasketType, CustomerType, ItemType, UserType } from "../Types";
import { GlobalStateContext } from "./GlobalStateContext";
import { getBasket } from "../API/BasketApi";

type GlobalStateProviderProps = {children: ReactNode;};

export function GlobalStateProvider({ children }: GlobalStateProviderProps) {

  const [user, setUser] = useState<UserType>();
  const [customer, setCustomer] = useState<CustomerType>();
  const [paymentSteps, setPaymentSteps] = useState(0);

  const [globalBasket, setGlobalBasket] = useState<BasketType>();
  const [totalCost, setTotalCost] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const getUserInfo = async ()=>{
    try {
      const response = await fetch("https://localhost:5001/api/account/user-info", {
        credentials: "include"
      });
      if (response.status === 204) {
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      console.log(data);
      setUser(data);
    } catch (error) {
      console.log(error)
    }
  }

  const getBasketData = async () => {
    const data = await getBasket();
    let total = 0;
    let quantity = 0;
    console.log(data);
    if(data && data.items && data.items.length > 0){
      data.items.forEach((item: ItemType)=>{
        const cost = (item.price/100) * (item.quantity);
        total = total + cost;
        quantity = quantity + item.quantity;
      })
      setGlobalBasket(data);
      setTotalCost(total);
      setQuantity(quantity);
    }else{
      setGlobalBasket(undefined);
      setQuantity(0);
      setTotalCost(0);
    }
  }

  const logout = async ()=>{
    try {
      const response = await fetch("https://localhost:5001/api/account/logout", {
        credentials: "include",
        method: "POST"
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    const fn = async ()=>{
      getBasketData();
      getUserInfo();
    }
    fn();
  }, []);

  return (
    <GlobalStateContext.Provider value={{ globalBasket, setGlobalBasket, totalCost, quantity, getBasketData, user, logout, setUser, getUserInfo, setCustomer, customer, paymentSteps, setPaymentSteps }}>
      {children}
    </GlobalStateContext.Provider>
  );
}