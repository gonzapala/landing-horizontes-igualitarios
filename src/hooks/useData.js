import { useState, useEffect } from 'react'

const cache = {}
const BASE_URL = import.meta.env.VITE_DATA_BASE_URL || `${import.meta.env.BASE_URL}data`

function useData(nombre) {
  const [data, setData] = useState(cache[nombre] || null)
  const [loading, setLoading] = useState(!cache[nombre])
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cache[nombre]) {
      setData(cache[nombre])
      setLoading(false)
      return
    }

    let cancelado = false

    fetch(`${BASE_URL}/${nombre}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Error cargando ${nombre}: ${res.status}`)
        return res.json()
      })
      .then((json) => {
        if (cancelado) return
        cache[nombre] = json
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (cancelado) return
        setError(err.message)
        setLoading(false)
      })

    return () => {
      cancelado = true
    }
  }, [nombre])

  return { data, loading, error }
}

export default useData
