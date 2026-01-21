import { useState, useEffect } from "react";

export const useFetch = (url: string) => {
  
    const [isLoaded, setLoaded] = useState(false)
    const [data, setData] = useState([])
    const [error, setError] = useState(null)
 

    useEffect( () => {

    fetch(url, {
        method: 'GET',        
    })
      .then((result) => result.json())
      .then((json) => {
        setLoaded(true)
        setData(json)
      })
      .catch((err) => {
        setLoaded(true)
        setError(err)
      });
  
    }, [url])

    return [isLoaded, data, error]
};
