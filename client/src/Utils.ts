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

      const x = await response.text();

      console.log(x);

      if(x){
        console.log(JSON.parse(x));
      }

    } catch (error) {
      console.error(error);
    }
}