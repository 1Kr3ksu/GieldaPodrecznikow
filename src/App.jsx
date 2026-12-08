import './App.css'
import { ogloszenia } from './components/dane.jsx'
import Header from './components/header.jsx'
import KartaOgloszenia from './components/KartaOgloszenia.jsx'
import ListaOgloszen from './components/ListaOgloszen.jsx'

function App() {
  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <ListaOgloszen />
    </main>
  )
}

export default App
