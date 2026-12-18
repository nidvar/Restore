import { createContext } from "react";
import type { BasketType, UserType } from "../Types";

type GlobalStateContextType = {
  globalBasket: BasketType | undefined;
  setGlobalBasket: React.Dispatch<React.SetStateAction<BasketType | undefined>>;
  getBasketData: ()=> void;
  quantity: number;
  totalCost: number;
  user: UserType | undefined;
  logout: ()=> void;
  setUser: React.Dispatch<React.SetStateAction<UserType | undefined>>;
  getUserInfo: ()=> void;
};

export const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);