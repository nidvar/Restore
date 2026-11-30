import { createContext } from "react";
import type { BasketType } from "../Types";

type GlobalStateContextType = {
  globalBasket: BasketType | undefined;
  setGlobalBasket: React.Dispatch<React.SetStateAction<BasketType | undefined>>;
  getBasketData: ()=> void;
  quantity: number;
  totalCost: number;
};

export const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);