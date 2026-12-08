import './App.css'
import { ogloszenia } from './components/dane.jsx'
import Header from './components/header.jsx'
import KartaOgloszenia from './components/KartaOgloszenia.jsx'

function App() {
  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <div className="row g-3 mt-2">
        {ogloszenia.map((ogloszenie) => (
          <div className="col-12 col-md-6 col-lg-4" key={ogloszenie.id}>
            <KartaOgloszenia ogloszenie={ogloszenie} />
          </div>
        ))}
      </div>
    </main>
  )
}

export default App
