import { useState } from 'react'

const poczatkoweDane = {
  tytul: '',
  przedmiot: '',
  klasa: '',
  cena: '',
  stan: '',
  sprzedane: false,
}

function Formularz({ onDodaj }) {
  const [formData, setFormData] = useState(poczatkoweDane)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    const newValue = type === 'checkbox'
      ? checked
      : type === 'number' && value !== ''
        ? Number(value)
        : value

    setFormData((previousData) => ({
      ...previousData,
      [name]: newValue,
    }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const klasa = Number(formData.klasa)
    const cena = Number(formData.cena)

    if (!formData.tytul.trim()) {
      setError('Podaj tytuł ogłoszenia.')
      return
    }

    if (!formData.przedmiot || !formData.stan) {
      setError('Wybierz przedmiot i stan książki.')
      return
    }

    if (formData.klasa === '' || !Number.isInteger(klasa) || klasa < 1 || klasa > 8) {
      setError('Klasa musi być liczbą całkowitą od 1 do 8.')
      return
    }

    if (formData.cena === '' || !Number.isFinite(cena) || cena < 1 || cena > 180) {
      setError('Cena musi mieścić się w zakresie od 1 do 180 zł.')
      return
    }

    onDodaj({
      ...formData,
      tytul: formData.tytul.trim(),
      klasa,
      cena,
    })
    setFormData(poczatkoweDane)
    setError('')
  }

  return (
    <>
      <form className="text-start" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="tytul" className="form-label">Tytuł</label>
          <input
            id="tytul"
            name="tytul"
            type="text"
            className="form-control"
            value={formData.tytul}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="przedmiot" className="form-label">Przedmiot</label>
          <select
            id="przedmiot"
            name="przedmiot"
            className="form-select"
            value={formData.przedmiot}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Wybierz przedmiot</option>
            <option value="Matematyka">Matematyka</option>
            <option value="Język polski">Język polski</option>
            <option value="Historia">Historia</option>
            <option value="Biologia">Biologia</option>
            <option value="Geografia">Geografia</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="klasa" className="form-label">Klasa</label>
          <input
            id="klasa"
            name="klasa"
            type="number"
            min="1"
            max="8"
            step="1"
            className="form-control"
            value={formData.klasa}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="cena" className="form-label">Cena (zł)</label>
          <input
            id="cena"
            name="cena"
            type="number"
            min="1"
            max="180"
            step="0.01"
            className="form-control"
            value={formData.cena}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="stan" className="form-label">Stan</label>
          <select
            id="stan"
            name="stan"
            className="form-select"
            value={formData.stan}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Wybierz stan</option>
            <option value="bardzo dobry">Bardzo dobry</option>
            <option value="dobry">Dobry</option>
            <option value="jak nowy">Jak nowy</option>
          </select>
        </div>

        <div className="form-check mb-3">
          <input
            id="sprzedane"
            name="sprzedane"
            type="checkbox"
            className="form-check-input"
            checked={formData.sprzedane}
            onChange={handleChange}
          />
          <label htmlFor="sprzedane" className="form-check-label">Sprzedane</label>
        </div>
        <button type="submit" className="btn btn-primary">Dodaj</button>
      </form>
      {error && <div className="alert alert-danger mt-3" role="alert">{error}</div>}
    </>
  )
}

export default Formularz
