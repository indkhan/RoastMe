import { useState, useCallback } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Flame, ArrowLeft, ArrowRight } from "lucide-react"
import { questions, type Answers } from "@/lib/questions"

export function QuizPage() {
  const navigate = useNavigate()
  const { referrerId } = useParams()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [name, setName] = useState("")
  const [direction, setDirection] = useState<"forward" | "back">("forward")

  const totalSteps = questions.length + 1
  const progress = ((step + 1) / totalSteps) * 100
  const currentQuestion = step < questions.length ? questions[step] : null
  const isNameStep = step === questions.length
  const canProceed = isNameStep
    ? name.trim().length > 0
    : answers[questions[step]?.id]?.length > 0

  const setAnswer = useCallback((questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }, [])

  const goNext = useCallback(() => {
    if (step < questions.length) {
      setDirection("forward")
      setStep((s) => s + 1)
    } else if (name.trim()) {
      submitQuiz()
    }
  }, [step, name])

  const goBack = useCallback(() => {
    if (step > 0) {
      setDirection("back")
      setStep((s) => s - 1)
    } else {
      navigate("/")
    }
  }, [step, navigate])

  const submitQuiz = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-roast`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            name: name.trim(),
            answers,
            referrerId: referrerId || null,
          }),
        }
      )

      if (!res.ok) throw new Error("Failed to generate roast")

      const data = await res.json()
      navigate(`/roast/${data.id}`)
    } catch (err) {
      console.error("Quiz submission failed:", err)
    }
  }

  return (
    <div className="flex min-h-svh flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 border-b px-4 py-3">
        <Button variant="ghost" size="icon-sm" onClick={goBack}>
          <ArrowLeft className="size-4" />
        </Button>
        <div className="flex-1">
          <Progress value={progress} className="h-2" />
        </div>
        <span className="text-xs text-muted-foreground">
          {step + 1}/{totalSteps}
        </span>
      </div>

      {/* Question */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div
          key={step}
          className="w-full max-w-lg animate-slide-up"
          style={{
            animationDirection: direction === "back" ? "reverse" : "normal",
          }}
        >
          {isNameStep ? (
            <div className="flex flex-col items-center gap-6 text-center">
              <Flame className="size-12 text-flame animate-flame-pulse" />
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Almost there! What's your name?
              </h2>
              <p className="text-muted-foreground">
                So we know who to roast
              </p>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-12 text-center text-lg"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter" && name.trim()) goNext()
                }}
              />
            </div>
          ) : currentQuestion ? (
            <div className="flex flex-col items-center gap-6 text-center">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {currentQuestion.text}
              </h2>

              {currentQuestion.type === "multiple" && currentQuestion.options ? (
                <div className="grid w-full gap-3">
                  {currentQuestion.options.map((option) => (
                    <Card
                      key={option}
                      className={`cursor-pointer transition-all hover:border-flame/50 hover:bg-flame/5 ${
                        answers[currentQuestion.id] === option
                          ? "border-flame bg-flame/10"
                          : ""
                      }`}
                      onClick={() => setAnswer(currentQuestion.id, option)}
                    >
                      <CardContent className="py-3">
                        <span className="text-sm font-medium">{option}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Input
                  value={answers[currentQuestion.id] || ""}
                  onChange={(e) =>
                    setAnswer(currentQuestion.id, e.target.value)
                  }
                  placeholder="Type your answer..."
                  className="h-12 text-center text-lg"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && answers[currentQuestion.id]) goNext()
                  }}
                />
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t px-4 py-4">
        <div className="mx-auto flex max-w-lg justify-end">
          <Button
            onClick={goNext}
            disabled={!canProceed}
            className="bg-flame hover:bg-flame/90 text-flame-foreground"
          >
            {isNameStep ? (
              <>
                <Flame className="size-4" /> Get Roasted
              </>
            ) : (
              <>
                Next <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
