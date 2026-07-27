//custom hooks
import {useState, useEffect} from 'react';
  function usecurrencychanger(currencyA){
   const [data,setData]= useState({});
     useEffect(()=>{
        
      fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyA}.json`)
      .then((res)=>(res.json()))
      .then((res)=>setData(res[currencyA]))
     },[currencyA])
     return data;
  }
  export default usecurrencychanger;