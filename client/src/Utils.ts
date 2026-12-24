export const tryCatchFn = async (api: string, method?: string, headers?: boolean, body?: object)=>{
    try {
      const response = await fetch("https://localhost:5001/api/" + api, { 
        method: method, 
        credentials: "include",
        headers: headers? {
          "Content-Type": "application/json"
        }: undefined,
        body: JSON.stringify(body)
      });
      if(api === "login?useCookies=true"){
        const x = await response.text();
        return x === ""? {success: true}:JSON.parse(x);
      }else{
        return await response.json();
      }
    } catch (error) {
      console.error(error);
    }
}