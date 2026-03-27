import * as scoreService from '../services/scoreService.js'

export const getScores = async (req, res, next) => {
  try {
    const scores = await scoreService.getUserScores(req.user.id)
    res.json({ success: true, scores })
  } catch (err) { next(err) }
}

export const addScore = async (req, res, next) => {
  try {
    const { score, playedAt } = req.body
    const scores = await scoreService.addScore(req.user.id, score, playedAt)
    res.status(201).json({ success: true, scores })
  } catch (err) { next(err) }
}

export const updateScore = async (req, res, next) => {
  try {
    const updated = await scoreService.updateScore(req.user.id, req.params.id, req.body)
    res.json({ success: true, score: updated })
  } catch (err) { next(err) }
}

export default { getScores, addScore, updateScore }
