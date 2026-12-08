import { useRef, useState } from 'react'
import './App.css'
import { ogloszenia } from './components/Dane.jsx'
import Header from './components/Header.jsx'
import ListaOgloszen from './components/ListaOgloszen.jsx'
import Formularz from './components/Formularz.jsx'

function App() {
  const [listaOgloszen, setListaOgloszen] = useState(ogloszenia)
  const nastepneId = useRef(
    ogloszenia.reduce((maxId, ogloszenie) => Math.max(maxId, ogloszenie.id), 0) + 1,
  )

  function dodajOgloszenie(noweOgloszenie) {
    const dodaneOgloszenie = { ...noweOgloszenie, id: nastepneId.current }
    nastepneId.current += 1
    setListaOgloszen((poprzednieOgloszenia) => [...poprzednieOgloszenia, dodaneOgloszenie])
    console.log('Dodano ogłoszenie:', dodaneOgloszenie)
  }

  function usunOgloszenie(id) {
    setListaOgloszen((poprzednieOgloszenia) =>
      poprzednieOgloszenia.filter((ogloszenie) => ogloszenie.id !== id),
    )
  }

  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <Formularz onDodaj={dodajOgloszenie} />
      <ListaOgloszen ogloszenia={listaOgloszen} onUsun={usunOgloszenie} />
    </main>
  )
}

export default App
