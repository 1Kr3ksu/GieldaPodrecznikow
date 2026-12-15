function KartaOgloszenia({ ogloszenie, onUsun, onZmienStatus }) {
  return (
    <article className="card h-100 text-start">
      <div className="card-body">
        <h2 className="card-title h5">{ogloszenie.tytul}</h2>
        <p className="card-text mb-1">ID: {ogloszenie.id}</p>
        <p className="card-text mb-1">Przedmiot: {ogloszenie.przedmiot}</p>
        <p className="card-text mb-1">Klasa: {ogloszenie.klasa}</p>
        <p className="card-text mb-1">Cena: {ogloszenie.cena} zł</p>
        <p className="card-text mb-2">Stan: {ogloszenie.stan}</p>
        <span className={`badge ${ogloszenie.sprzedane ? 'text-bg-secondary' : 'text-bg-success'}`}>
          {ogloszenie.sprzedane ? 'Sprzedane' : 'Dostępne'}
        </span>
        <button
          type="button"
          className="btn btn-outline-primary mt-3 me-2"
          onClick={() => onZmienStatus(ogloszenie.id)}
        >
          {ogloszenie.sprzedane ? 'Oznacz jako dostępne' : 'Oznacz jako sprzedane'}
        </button>
        <button
          type="button"
          className="btn btn-outline-danger mt-3"
          onClick={() => onUsun(ogloszenie.id)}
        >
          Usuń
        </button>
      </div>
    </article>
  )
}

export default KartaOgloszenia