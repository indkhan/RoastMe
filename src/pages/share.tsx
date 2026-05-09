import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { Flame, Eye } from "lucide-react"
import { supabase } from "@/lib/supabase"


interface RoastData {
  id: string
  name: string
  roast_text: string
  personality_type: string
}

export function SharePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [sharerRoast, setSharerRoast] = useState<RoastData | null>(null)
  const [myRoast, setMyRoast] = useState<RoastData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!id) return

    const fetchData = async () => {
      // Get the share record
      const { data: shareData } = await supabase
        .from("shares")
        .select("*")
        .eq("id", id)
        .maybeSingle()

      if (!shareData) {
        setError("This share link doesn't exist.")
        setLoading(false)
        return
      }

      // Get the sharer's roast
      const { data: roastData } = await supabase
        .from("roasts")
        .select("id, name, roast_text, personality_type")
        .eq("id", shareData.sharer_roast_id)
        .maybeSingle()

      if (roastData) {
        setSharerRoast(roastData as RoastData)
      }

      // Check if the friend already completed their roast (referrer_roast_id matches sharer)
      const { data: friendRoast } = await supabase
        .from("roasts")
        .select("id, name, roast_text, personality_type")
        .eq("referrer_roast_id", shareData.sharer_roast_id)
        .maybeSingle()

      if (friendRoast) {
        setMyRoast(friendRoast as RoastData)
      }

      setLoading(false)
    }

    fetchData()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4">
        <Spinner className="size-8 text-flame" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg text-muted-foreground">{error}</p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    )
  }

  // If the friend already completed their roast, show side-by-side
  if (myRoast && sharerRoast) {
    return (
      <div className="flex min-h-svh flex-col items-center px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold tracking-tight">
          Roast Comparison
        </h1>
        <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
          <Card className="border-flame/30">
            <div className="bg-flame/10 px-6 py-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">{sharerRoast.name}</h3>
                <Badge className="bg-flame text-flame-foreground border-0 text-xs">
                  {sharerRoast.personality_type}
                </Badge>
              </div>
            </div>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed">{sharerRoast.roast_text}</p>
            </CardContent>
          </Card>
          <Card className="border-ember/30">
            <div className="bg-ember/10 px-6 py-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">{myRoast.name}</h3>
                <Badge className="bg-ember text-ember-foreground border-0 text-xs">
                  {myRoast.personality_type}
                </Badge>
              </div>
            </div>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed">{myRoast.roast_text}</p>
            </CardContent>
          </Card>
        </div>
        <Button
          className="mt-6 bg-flame hover:bg-flame/90 text-flame-foreground"
          onClick={() => navigate(`/battle/${id}`)}
        >
          <Flame className="size-4" /> Start a Battle
        </Button>
      </div>
    )
  }

  // Teaser page for the friend
  const blurredText = sharerRoast
    ? sharerRoast.roast_text.slice(0, 80) + "..."
    : ""

  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-4 py-8 text-center">
      <div className="flex max-w-md flex-col items-center gap-6">
        <Flame className="size-16 text-flame animate-flame-pulse" />

        <h1 className="text-3xl font-extrabold tracking-tight">
          {sharerRoast?.name || "Someone"} just got roasted.
          <br />
          <span className="text-flame">Think you can handle yours?</span>
        </h1>

        {sharerRoast && (
          <Card className="w-full border-flame/20 overflow-hidden">
            <div className="bg-flame/10 px-6 py-3">
              <div className="flex items-center justify-between">
                <span className="font-bold">{sharerRoast.name}'s Roast</span>
                <Badge className="bg-flame text-flame-foreground border-0 text-xs">
                  {sharerRoast.personality_type}
                </Badge>
              </div>
            </div>
            <CardContent className="pt-4">
              <p className="text-sm leading-relaxed blur-sm select-none">
                {blurredText}
              </p>
              <div className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <Eye className="size-3" /> Take the quiz to see the full roast
              </div>
            </CardContent>
          </Card>
        )}

        <Button
          size="lg"
          className="h-12 px-8 text-lg font-bold bg-flame hover:bg-flame/90 text-flame-foreground"
          onClick={() => navigate(`/quiz/${sharerRoast?.id}`)}
        >
          <Flame className="size-5" /> Get My Roast
        </Button>

        <p className="text-sm text-muted-foreground">
          Takes under 2 minutes. No sign-up required.
        </p>
      </div>
    </div>
  )
}
