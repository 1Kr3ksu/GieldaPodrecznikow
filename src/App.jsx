import './App.css'
import { ogloszenia } from './components/dane.jsx'
import Header from './components/header.jsx'

function App() {
  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <div className="row g-3 mt-2">
        {ogloszenia.map((ogloszenie) => (
          <div className="col-12 col-md-6 col-lg-4" key={ogloszenie.id}>
            <article className="card h-100 text-start">
              <div className="card-body">
                <h2 className="card-title h5">{ogloszenie.tytul}</h2>
                <p className="card-text mb-1">Przedmiot: {ogloszenie.przedmiot}</p>
                <p className="card-text mb-1">Klasa: {ogloszenie.klasa}</p>
                <p className="card-text mb-1">Cena: {ogloszenie.cena} zł</p>
                <p className="card-text mb-2">Stan: {ogloszenie.stan}</p>
                <span className={`badge ${ogloszenie.sprzedane ? 'text-bg-secondary' : 'text-bg-success'}`}>
                  {ogloszenie.sprzedane ? 'Sprzedane' : 'Dostępne'}
                </span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  )
}

export default App
