import { useState } from 'react'
import './App.css'
import { ogloszenia } from './components/Dane.jsx'
import Header from './components/Header.jsx'
import ListaOgloszen from './components/ListaOgloszen.jsx'
import Formularz from './components/Formularz.jsx'

function App() {
  const [listaOgloszen, setListaOgloszen] = useState(ogloszenia)

  function dodajOgloszenie(noweOgloszenie) {
    setListaOgloszen((poprzednieOgloszenia) => {
      const najwyzszeId = poprzednieOgloszenia.reduce(
        (maxId, ogloszenie) => Math.max(maxId, ogloszenie.id),
        0,
      )

      return [...poprzednieOgloszenia, { ...noweOgloszenie, id: najwyzszeId + 1 }]
    })
  }

  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <Formularz onDodaj={dodajOgloszenie} />
      <ListaOgloszen ogloszenia={listaOgloszen} />
    </main>
  )
}

export default App
