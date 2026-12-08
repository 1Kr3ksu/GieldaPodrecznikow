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
  }

  function handleSubmit(event) {
    event.preventDefault()
    onDodaj({
      ...formData,
      klasa: Number(formData.klasa),
      cena: Number(formData.cena),
    })
    setFormData(poczatkoweDane)
  }

  return (
    <form className="text-start" onSubmit={handleSubmit}>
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
          min="0"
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
  )
}

export default Formularz
