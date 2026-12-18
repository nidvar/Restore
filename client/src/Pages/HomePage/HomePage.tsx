import { useEffect } from 'react';
import './HomePage.css';

function HomePage() {

  // const deleteAllUsers = async ()=>{
  //   try {
  //     const response = await fetch("https://localhost:5001/api/account/delete-all-users", {
  //       method: "DELETE",
  //       credentials: "include"
  //     });
  //     if (response.status === 204) {
  //       return;
  //     }

  //     if (!response.ok) {
  //       throw new Error(`HTTP error: ${response.status}`);
  //     }

  //     const data = await response.json();
  //     console.log(data);
  //   } catch (error) {
  //     console.log(error)
  //   }
  // }

  const getAllUsers = async ()=>{
    try {
      const response = await fetch("https://localhost:5001/api/account/get-all-users", {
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
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{getAllUsers()}, [])

  return (
    <div className="page">
      <div className="page-container home-page-container">
        <h2 className="app-heading">Full stack e-commerce</h2>
        <p><strong>Frontend</strong>: React / TypeScript</p>
        <p><strong>Backend</strong>: ASP.NET Core / Entity / C#</p>
        <p>Simple full stack application to demonstrate Asp .Net C#</p>
        {/* <button onClick={deleteAllUsers}>delete all</button> */}
      </div>
    </div>
  )
}

export default HomePage
