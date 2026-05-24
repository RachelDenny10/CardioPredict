import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPrediction } from '../api/predict'
import Disclaimer from '../components/Disclaimer'

const FIELDS = [
  {
    group: 'Personal Information',
    fields: [
      { key: 'age',     label: 'Age',   hint: 'years (1–120)',  type: 'number', min: 1,   max: 120, step: 1   },
      { key: 'sex',     label: 'Sex',   hint: '',               type: 'select',
        options: [{ value: 1, label: 'Male' }, { value: 0, label: 'Female' }] },
    ]
  },
  {
    group: 'Clinical Measurements',
    fields: [
      { key: 'trestbps', label: 'Resting blood pressure', hint: 'mm Hg (50–250)',  type: 'number', min: 50,  max: 250, step: 1 },
      { key: 'chol',     label: 'Serum cholesterol',      hint: 'mg/dl (50–700)',  type: 'number', min: 50,  max: 700, step: 1 },
      { key: 'fbs',      label: 'Fasting blood sugar > 120 mg/dl', hint: '', type: 'select',
        options: [{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }] },
      { key: 'thalach',  label: 'Maximum heart rate achieved', hint: 'bpm (50–250)', type: 'number', min: 50, max: 250, step: 1 },
    ]
  },
  {
    group: 'ECG & Exercise Results',
    fields: [
      { key: 'restecg', label: 'Resting ECG results', hint: '', type: 'select',
        options: [
          { value: 0, label: 'Normal' },
          { value: 1, label: 'ST-T wave abnormality' },
          { value: 2, label: 'Left ventricular hypertrophy' }
        ]
      },
      { key: 'exang',   label: 'Exercise induced angina', hint: '', type: 'select',
        options: [{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }] },
      { key: 'oldpeak', label: 'ST depression (exercise vs rest)', hint: '0–10', type: 'number', min: 0, max: 10, step: 0.1 },
      { key: 'slope',   label: 'Slope of peak exercise ST segment', hint: '', type: 'select',
        options: [
          { value: 1, label: 'Upsloping' },
          { value: 2, label: 'Flat' },
          { value: 3, label: 'Downsloping' }
        ]
      },
    ]
  },
  {
    group: 'Cardiac Diagnostics',
    fields: [
      { key: 'cp', label: 'Chest pain type', hint: '', type: 'select',
        options: [
          { value: 1, label: 'Typical angina' },
          { value: 2, label: 'Atypical angina' },
          { value: 3, label: 'Non-anginal pain' },
          { value: 4, label: 'Asymptomatic' }
        ]
      },
      { key: 'ca', label: 'Major vessels coloured by fluoroscopy', hint: '0–3', type: 'select',
        options: [
          { value: 0, label: '0' },
          { value: 1, label: '1' },
          { value: 2, label: '2' },
          { value: 3, label: '3' }
        ]
      },
      { key: 'thal', label: 'Thalassemia', hint: '', type: 'select',
        options: [
          { value: 3, label: 'Normal' },
          { value: 6, label: 'Fixed defect' },
          { value: 7, label: 'Reversible defect' }
        ]
      },
    ]
  }
]

const initialValues = {
  age: '', sex: '1', cp: '1', trestbps: '', chol: '',
  fbs: '0', restecg: '0', thalach: '', exang: '0',
  oldpeak: '', slope: '1', ca: '0', thal: '3'
}

export default function PredictionForm() {
  const navigate  = useNavigate()
  const [values,  setValues]  = useState(initialValues)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  function handleChange(key, value) {
    setValues(v => ({ ...v, [key]: value }))
    setErrors(e => ({ ...e, [key]: null }))
  }

  function validate() {
    const newErrors = {}
    FIELDS.forEach(group => {
      group.fields.forEach(f => {
        const val = values[f.key]
        if (val === '' || val === null || val === undefined) {
          newErrors[f.key] = 'This field is required'
        } else if (f.type === 'number') {
          const num = parseFloat(val)
          if (isNaN(num))               newErrors[f.key] = 'Must be a number'
          else if (num < f.min)         newErrors[f.key] = `Minimum value is ${f.min}`
          else if (num > f.max)         newErrors[f.key] = `Maximum value is ${f.max}`
        }
      })
    })
    return newErrors
  }

  async function handleSubmit() {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setLoading(true)
    setApiError(null)

    // Convert all values to numbers before sending
    const payload = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, parseFloat(v)])
    )

    const { data, error } = await getPrediction(payload)

    setLoading(false)

    if (error) {
      setApiError(error)
      return
    }

    // Pass results to Results page via navigation state
    navigate('/results', { state: { result: data, inputs: values } })
  }

  return (
    <div className="page-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-primary)' }}>
          Heart Risk Assessment
        </h1>
        <p className="text-muted mt-1">
          Fill in all fields below. All values should reflect your most recent
          clinical measurements.
        </p>
      </div>

      {apiError && (
        <div style={{
          background: '#fdedec', border: '1px solid var(--color-danger)',
          borderRadius: 'var(--radius-sm)', padding: '0.85rem 1rem',
          marginBottom: '1.5rem', color: 'var(--color-danger)', fontSize: '0.9rem'
        }}>
          ⚠️ {apiError}
        </div>
      )}

      {FIELDS.map(group => (
        <div key={group.group} className="card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">{group.group}</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0 1.5rem'
          }}>
            {group.fields.map(f => (
              <div key={f.key} className="form-group">
                <label className="form-label">
                  {f.label}
                  {f.hint && <span>{f.hint}</span>}
                </label>

                {f.type === 'select' ? (
                  <select
                    className={`form-select${errors[f.key] ? ' error' : ''}`}
                    value={values[f.key]}
                    onChange={e => handleChange(f.key, e.target.value)}
                  >
                    {f.options.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    className={`form-input${errors[f.key] ? ' error' : ''}`}
                    value={values[f.key]}
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    onChange={e => handleChange(f.key, e.target.value)}
                    placeholder={`${f.min} – ${f.max}`}
                  />
                )}

                {errors[f.key] && (
                  <span className="error-msg">{errors[f.key]}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="card">
        <button
          className="btn btn-primary btn-full"
          onClick={handleSubmit}
          disabled={loading}
          style={{ fontSize: '1.05rem', padding: '0.9rem' }}
        >
          {loading ? '⏳ Analysing...' : 'Get My Risk Assessment →'}
        </button>
      </div>

      <Disclaimer />
    </div>
  )
}