import Button from "../../Components/Button/Button";

function AccountPage() {

  const deleteUserAccount = async () => {
    try {
      const response = await fetch(
        "https://localhost:5001/api/account/delete-user-account",
        {
          method: "DELETE",
          credentials: "include"
        }
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const data = await response.json();
      console.log(data);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page">
      <div className="page-container">
        <h1>Account</h1>
        <Button buttonText="Delete Account" fn={deleteUserAccount}></Button>
      </div>
    </div>
  )
}

export default AccountPage
