import { createContext } from "react";
import type { BasketType, CustomerType, UserType } from "../Types";

type GlobalStateContextType = {
  globalBasket: BasketType | undefined;
  setGlobalBasket: React.Dispatch<React.SetStateAction<BasketType | undefined>>;
  getBasketData: () => Promise<void>;
  quantity: number;
  totalCost: number;
  user: UserType | undefined;
  customer: CustomerType | undefined;
  logout: ()=> void;
  setUser: React.Dispatch<React.SetStateAction<UserType | undefined>>;
  getUserInfo: ()=> void;
  setCustomer: React.Dispatch<React.SetStateAction<CustomerType | undefined>>;
  paymentSteps: number;
  setPaymentSteps: React.Dispatch<React.SetStateAction<number>>;
};

export const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);