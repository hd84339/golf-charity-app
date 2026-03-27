import { useState, useEffect, useCallback } from 'react'
import { scoreService } from '../services/scoreService'
import toast from 'react-hot-toast'

export function useScores() {
  const [scores, setScores]   = useState([])
  const [loading, setLoading] = useState(false)

  const fetchScores = useCallback(async () => {
    setLoading(true)
    try {
      const data = await scoreService.getScores()
      setScores(data.scores)
    } catch (err) {
      toast.error('Failed to load scores')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchScores() }, [fetchScores])

  const addScore = async (score, playedAt) => {
    try {
      const data = await scoreService.addScore(score, playedAt)
      setScores(data.scores) // backend returns updated list
      toast.success('Score added!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add score')
    }
  }

  return { scores, loading, addScore, refetch: fetchScores }
}
