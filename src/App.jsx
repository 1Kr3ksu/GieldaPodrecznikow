import { useRef, useState } from 'react'
import './App.css'
import { ogloszenia } from './components/Dane.jsx'
import Header from './components/Header.jsx'
import ListaOgloszen from './components/ListaOgloszen.jsx'
import Formularz from './components/Formularz.jsx'

function App() {
  const [listaOgloszen, setListaOgloszen] = useState(ogloszenia)
  const [fraza, setFraza] = useState('')
  const [przedmiot, setPrzedmiot] = useState('Wszystkie')
  const nastepneId = useRef(
    ogloszenia.reduce((maxId, ogloszenie) => Math.max(maxId, ogloszenie.id), 0) + 1,
  )
  const pasujaceOgloszenia = listaOgloszen.filter((ogloszenie) =>
    (przedmiot === 'Wszystkie' || ogloszenie.przedmiot === przedmiot) &&
      ogloszenie.tytul.toLocaleLowerCase('pl-PL').includes(fraza.trim().toLocaleLowerCase('pl-PL')),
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

  function przelaczStatusOgloszenia(id) {
    setListaOgloszen((poprzednieOgloszenia) =>
      poprzednieOgloszenia.map((ogloszenie) =>
        ogloszenie.id === id
          ? { ...ogloszenie, sprzedane: !ogloszenie.sprzedane }
          : ogloszenie,
      ),
    )
  }

  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <Formularz onDodaj={dodajOgloszenie} />
      <div className="mt-4 mb-3 text-start">
        <label htmlFor="wyszukiwanie" className="form-label">Szukaj podręcznika po tytule</label>
        <input
          id="wyszukiwanie"
          type="search"
          className="form-control"
          value={fraza}
          onChange={(event) => setFraza(event.target.value)}
        />
      </div>
      <div className="mb-3 text-start">
        <label htmlFor="filtr-przedmiotu" className="form-label">Filtruj po przedmiocie</label>
        <select
          id="filtr-przedmiotu"
          className="form-select"
          value={przedmiot}
          onChange={(event) => setPrzedmiot(event.target.value)}
        >
          <option value="Wszystkie">Wszystkie</option>
          {[...new Set(ogloszenia.map((ogloszenie) => ogloszenie.przedmiot))].map((nazwaPrzedmiotu) => (
            <option key={nazwaPrzedmiotu} value={nazwaPrzedmiotu}>{nazwaPrzedmiotu}</option>
          ))}
        </select>
      </div>
      <p className="text-start">Wyświetlono {pasujaceOgloszenia.length} z {listaOgloszen.length}</p>
      {pasujaceOgloszenia.length > 0 ? (
        <ListaOgloszen
          ogloszenia={pasujaceOgloszenia}
          onUsun={usunOgloszenie}
          onZmienStatus={przelaczStatusOgloszenia}
        />
      ) : (
        <p role="status">Nie znaleziono ogłoszeń pasujących do wyszukiwania.</p>
      )}
    </main>
  )
}

export default App
