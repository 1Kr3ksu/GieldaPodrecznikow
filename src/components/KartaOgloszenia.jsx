function KartaOgloszenia({ ogloszenie }) {
  return (
    <article className="card h-100 text-start" >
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
      </div>
    </article>
  )
}

export default KartaOgloszenia