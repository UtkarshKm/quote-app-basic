
// import './App.css'

import { useState } from "react";
import Card from "./Card";

interface Quote {
  id: number;
  author: string;
  content: string;
}

function App() {

  const [quotes, setQuotes] = useState<Quote[]>([])

  async function getQuotes() {


    const url = 'https://api.freeapi.app/api/v1/public/quotes?page=1&limit=10&query=human';
    const options = { method: 'GET', headers: { accept: 'application/json' } };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      console.log(data);
      setQuotes(data?.data?.data ?? [])
    } catch (error) {
      console.error(error);
    }
  }


  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Quote feed</p>
        <h1>Get quotes</h1>
        <p className="lead">
          Pull a fresh set of quotes and browse them in a clean, modern layout.
        </p>

        <button className="action-button" onClick={getQuotes}>
          Get new quotes
        </button>
      </section>

      <section className="quotes-grid">
        {quotes.map((q) => (
          <Card key={q.id} author={q.author} content={q.content} />
        ))}
      </section>
    </main>
  )
}

export default App

