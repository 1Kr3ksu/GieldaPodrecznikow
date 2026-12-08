import './App.css'
import { ogloszenia } from './components/Dane.jsx'
import Header from './components/Header.jsx'
import ListaOgloszen from './components/ListaOgloszen.jsx'
import 

function App() {
  return (
    <main className="container py-4 text-center">
      <Header />
      <p>Witaj w naszej giełdzie podręczników!</p>
      <ListaOgloszen ogloszenia={ogloszenia} />
    </main>
  )
}

export default App
