import { useContext, useEffect } from "react";
import Button from "../../Components/Button/Button";
import { useNavigate } from "react-router";
import { GlobalStateContext } from "../../Context/GlobalStateContext";
import { tryCatchFn } from "../../Utils";

function AccountPage() {

  const navigate = useNavigate();
  const context = useContext(GlobalStateContext);

  const deleteUserAccount = async () => {
    const result = await tryCatchFn("account/delete-user-account", "DELETE");
    if(result){
      context?.setUser(undefined);
      navigate('/');
    }
  };

  const logOut = async () => {
    const result = await tryCatchFn("account/logout", "POST");
    if(result && result.success === true){
      navigate('/');
      context?.setUser(undefined);
    }else{
      console.log(result);
    }
  };

  useEffect(()=>{
    if(!context?.user?.email){
      navigate('/');
    }
  }, [context?.user?.email, navigate])

  return (
    <div className="page">
      <div className="page-container">
        <h1>Account</h1>
        <br /><br />
        <div className="flex gap-10">
          <Button buttonText="Logout" fn={logOut}></Button>
          <Button buttonText="Delete Account" fn={deleteUserAccount}></Button>
        </div>
      </div>
    </div>
  )
}

export default AccountPage
