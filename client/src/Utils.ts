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
      console.log(response)

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }
      return true;
    } catch (error) {
      console.error(error);
    }
}