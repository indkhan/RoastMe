import { Routes, Route } from "react-router-dom"
import { LandingPage } from "@/pages/landing"
import { QuizPage } from "@/pages/quiz"
import { RoastPage } from "@/pages/roast"
import { SharePage } from "@/pages/share"
import { BattlePage } from "@/pages/battle"

export function App() {
  return (
    <div className="min-h-svh bg-background">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/quiz/:referrerId" element={<QuizPage />} />
        <Route path="/roast/:id" element={<RoastPage />} />
        <Route path="/r/:id" element={<SharePage />} />
        <Route path="/battle/:id" element={<BattlePage />} />
      </Routes>
    </div>
  )
}

export default App
