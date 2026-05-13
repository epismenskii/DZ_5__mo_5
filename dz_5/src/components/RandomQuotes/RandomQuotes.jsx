import React, { useEffect, useState } from 'react'
import axios from "axios"
import "./style.css"

const RandomQuotes = () => {

    const [quotes, setQuotes] = useState([])
    const [loading, setLoading] = useState(true);

  const getQuotes = async () => {
    try {
      setLoading(true);

      const result = await axios.get(
        "https://dummyjson.com/quotes/random"
      );

      setQuotes(result.data);
    } catch (error) {
      alert("Произошла ощибка на сервере");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuotes();
  }, []);

  return (
<div className='wrapper'>
      <div className='wrapper_inner'>
        <h1>Random Quotes</h1>
        {loading ? (
            <h2>loading...</h2>
        ) : (
            <div>
            <h3>{quotes.quote}</h3>
            <p>{quotes.author}</p>
            <button onClick={getQuotes}>Update</button>
        </div>)}
    </div>
</div>
  )
}

export default RandomQuotes