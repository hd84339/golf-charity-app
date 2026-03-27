import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [scores, setScores]   = useState([])
  const [charity, setCharity] = useState(null)
  const [draws, setDraws]     = useState([])

  return (
    <AppContext.Provider value={{ scores, setScores, charity, setCharity, draws, setDraws }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
