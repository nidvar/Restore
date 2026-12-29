export const payments = async ()=>{
  try {
    const response = await fetch(import.meta.env.VITE_API_URL + "payments", {
      method: "POST",
      credentials: "include"
    });
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    return "Error";
  }
}