import { useEffect, useState, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { Swords, Trophy, ArrowLeft } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface BattleVerdict {
  categories: {
    label: string
    winner: "a" | "b" | "tie"
    comment: string
  }[]
  overall_winner: "a" | "b" | "tie"
  verdict: string
}

interface BattleData {
  id: string
  roast_a_id: string
  roast_b_id: string
  verdict: BattleVerdict | null
}

interface RoastData {
  id: string
  name: string
  roast_text: string
  personality_type: string
}

export function BattlePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [battle, setBattle] = useState<BattleData | null>(null)
  const [roastA, setRoastA] = useState<RoastData | null>(null)
  const [roastB, setRoastB] = useState<RoastData | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    if (!id) return

    const fetchData = async () => {
      // Get share to find the roasts
      const { data: shareData } = await supabase
        .from("shares")
        .select("sharer_roast_id")
        .eq("id", id)
        .maybeSingle()

      if (!shareData) {
        setLoading(false)
        return
      }

      // Get sharer roast
      const { data: aData } = await supabase
        .from("roasts")
        .select("id, name, roast_text, personality_type")
        .eq("id", shareData.sharer_roast_id)
        .maybeSingle()

      if (aData) setRoastA(aData as RoastData)

      // Get friend roast (referred by sharer)
      const { data: bData } = await supabase
        .from("roasts")
        .select("id, name, roast_text, personality_type")
        .eq("referrer_roast_id", shareData.sharer_roast_id)
        .maybeSingle()

      if (bData) setRoastB(bData as RoastData)

      // Check if battle already exists
      if (aData && bData) {
        const { data: existingBattle } = await supabase
          .from("battles")
          .select("*")
          .eq("roast_a_id", aData.id)
          .eq("roast_b_id", bData.id)
          .maybeSingle()

        if (existingBattle) {
          setBattle(existingBattle as BattleData)
        }
      }

      setLoading(false)
    }

    fetchData()
  }, [id])

  const startBattle = useCallback(async () => {
    if (!roastA || !roastB || generating) return
    setGenerating(true)

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-battle`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            roast_a_id: roastA.id,
            roast_b_id: roastB.id,
          }),
        }
      )

      if (!res.ok) throw new Error("Battle generation failed")

      const data = await res.json()
      setBattle(data)
    } catch (err) {
      console.error("Battle failed:", err)
    } finally {
      setGenerating(false)
    }
  }, [roastA, roastB, generating])

  if (loading) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4">
        <Spinner className="size-8 text-flame" />
      </div>
    )
  }

  if (!roastA || !roastB) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg text-muted-foreground">
          Both players need to complete their roasts first.
        </p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    )
  }

  const verdict = battle?.verdict

  return (
    <div className="flex min-h-svh flex-col items-center px-4 py-8">
      <Button
        variant="ghost"
        className="self-start mb-4"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="size-4" /> Back
      </Button>

      <div className="flex items-center gap-3 mb-8">
        <Swords className="size-8 text-flame" />
        <h1 className="text-3xl font-extrabold tracking-tight">
          Roast Battle
        </h1>
      </div>

      {/* Player Cards */}
      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2 mb-8">
        <Card className="border-flame/30">
          <div className="bg-flame/10 px-6 py-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{roastA.name}</h3>
              <Badge className="bg-flame text-flame-foreground border-0 text-xs">
                {roastA.personality_type}
              </Badge>
            </div>
          </div>
          <CardContent className="pt-4">
            <p className="text-sm leading-relaxed line-clamp-4">
              {roastA.roast_text}
            </p>
          </CardContent>
        </Card>
        <Card className="border-ember/30">
          <div className="bg-ember/10 px-6 py-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{roastB.name}</h3>
              <Badge className="bg-ember text-ember-foreground border-0 text-xs">
                {roastB.personality_type}
              </Badge>
            </div>
          </div>
          <CardContent className="pt-4">
            <p className="text-sm leading-relaxed line-clamp-4">
              {roastB.roast_text}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Battle Button or Results */}
      {!verdict && !generating && (
        <Button
          size="lg"
          className="bg-flame hover:bg-flame/90 text-flame-foreground h-12 px-8 text-lg font-bold"
          onClick={startBattle}
        >
          <Swords className="size-5" /> Start Battle
        </Button>
      )}

      {generating && (
        <div className="flex flex-col items-center gap-4">
          <Spinner className="size-8 text-flame" />
          <p className="text-muted-foreground">Judging the battle...</p>
        </div>
      )}

      {verdict && (
        <div className="w-full max-w-3xl animate-slide-up">
          {/* Overall Winner */}
          <Card className="mb-6 border-flame/30 overflow-hidden">
            <div className="bg-flame/10 px-6 py-4 text-center">
              <Trophy className="size-8 text-flame mx-auto mb-2" />
              <h2 className="text-2xl font-extrabold">
                {verdict.overall_winner === "tie"
                  ? "It's a Tie!"
                  : `${verdict.overall_winner === "a" ? roastA.name : roastB.name} Wins!`}
              </h2>
            </div>
            <CardContent className="pt-4 text-center">
              <p className="text-muted-foreground">{verdict.verdict}</p>
            </CardContent>
          </Card>

          {/* Category Results */}
          <div className="grid gap-3">
            {verdict.categories.map((cat, i) => (
              <Card
                key={i}
                className={
                  cat.winner === "a"
                    ? "border-flame/30"
                    : cat.winner === "b"
                      ? "border-ember/30"
                      : ""
                }
              >
                <CardContent className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{cat.label}</span>
                    <Badge
                      className={
                        cat.winner === "a"
                          ? "bg-flame text-flame-foreground border-0"
                          : cat.winner === "b"
                            ? "bg-ember text-ember-foreground border-0"
                            : ""
                      }
                    >
                      {cat.winner === "tie"
                        ? "Tie"
                        : cat.winner === "a"
                          ? roastA.name
                          : roastB.name}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cat.comment}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Button
              className="bg-flame hover:bg-flame/90 text-flame-foreground"
              onClick={() => navigate("/")}
            >
              Challenge Another Friend
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
