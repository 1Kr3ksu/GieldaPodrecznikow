import KartaOgloszenia from './KartaOgloszenia.jsx'

function ListaOgloszen({ ogloszenia, onUsun, onZmienStatus }) {
  return (
    <div className="row g-3 mt-2">
      {ogloszenia.map((ogloszenie) => (
        <div className="col-12 col-md-6 col-lg-4" key={ogloszenie.id}>
          <KartaOgloszenia
            ogloszenie={ogloszenie}
            onUsun={onUsun}
            onZmienStatus={onZmienStatus}
          />
        </div>
      ))}
    </div>
  )
}

export default ListaOgloszen