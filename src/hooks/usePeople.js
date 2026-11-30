import { useCallback, useEffect, useState } from 'react'
import { getPeople } from '../services/api'

// Loads a people group from the API and exposes loading, error, and retry state.
function usePeople({ group } = {}) {
  const [people, setPeople] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    getPeople({ group, signal: controller.signal })
      .then((results) => {
        if (!active) return
        setPeople(results)
        setStatus('success')
      })
      .catch((error) => {
        if (!active || error.name === 'AbortError') return
        setStatus('error')
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [group, attempt])

  const retry = useCallback(() => {
    setStatus('loading')
    setAttempt((current) => current + 1)
  }, [])

  return { people, status, retry }
}

export default usePeople
