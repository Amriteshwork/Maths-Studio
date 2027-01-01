import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ChapterPage from './pages/ChapterPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:grade/:chapter" element={<ChapterPage />} />
      <Route path="/:grade/:chapter/:section" element={<ChapterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
