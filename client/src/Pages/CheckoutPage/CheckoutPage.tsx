import { useContext, useEffect } from "react";
import { useParams } from "react-router";
import { GlobalStateContext } from "../../Context/GlobalStateContext";

function CheckoutPage() {

  const context = useContext(GlobalStateContext);
  const params = useParams();

  useEffect(()=>{
    console.log(params);
    console.log(context)
  }, []);

  return (
    <div className="page"> 
      <h1>Checkout</h1>
    </div>
  )
}

export default CheckoutPage
