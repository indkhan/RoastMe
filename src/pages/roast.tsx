import { useEffect, useState, useRef, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Flame, Share2, Download, Copy, UserPlus } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { toPng } from "html-to-image"

const LOADING_MESSAGES = [
  "Analyzing your personality…",
  "This might hurt…",
  "Consulting the roast oracle…",
  "Your friends were right about you…",
  "Preparing your emotional damage…",
  "Almost done being savage…",
]

interface RoastData {
  id: string
  name: string
  roast_text: string
  personality_type: string
  answers: Record<string, string>
}

export function RoastPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [roast, setRoast] = useState<RoastData | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [showShare, setShowShare] = useState(false)
  const [friendName, setFriendName] = useState("")
  const [shareLink, setShareLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!id) return

    const pollInterval = setInterval(async () => {
      const { data } = await supabase
        .from("roasts")
        .select("*")
        .eq("id", id)
        .maybeSingle()

      if (data && data.roast_text) {
        setRoast(data as RoastData)
        setLoading(false)
        clearInterval(pollInterval)
      }
    }, 2000)

    return () => clearInterval(pollInterval)
  }, [id])

  useEffect(() => {
    if (!loading) return
    const interval = setInterval(() => {
      setLoadingMsg((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [loading])

  // Typewriter effect for roast text
  useEffect(() => {
    if (!roast) return
    const text = roast.roast_text
    let i = 0
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayedText(text.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 20)
    return () => clearInterval(interval)
  }, [roast])

  const handleShareToFriend = useCallback(async () => {
    if (!friendName.trim() || !roast) return

    const { data } = await supabase
      .from("shares")
      .insert({
        sharer_roast_id: roast.id,
        friend_name: friendName.trim(),
      })
      .select("id")
      .maybeSingle()

    if (data) {
      const link = `${window.location.origin}/r/${data.id}`
      setShareLink(link)
    }
  }, [friendName, roast])

  const handleCopyLink = useCallback(async () => {
    await navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [shareLink])

  const handleDownloadCard = useCallback(async () => {
    if (!cardRef.current) return
    const dataUrl = await toPng(cardRef.current, {
      backgroundColor: "#1a1008",
      pixelRatio: 2,
    })
    const link = document.createElement("a")
    link.download = `roastme-${roast?.name || "roast"}.png`
    link.href = dataUrl
    link.click()
  }, [roast])

  const handleShareNative = useCallback(async () => {
    const url = `${window.location.origin}/roast/${roast?.id}`
    if (navigator.share) {
      await navigator.share({
        title: "I just got roasted!",
        text: `I got roasted as "${roast?.personality_type}" on RoastMe. Think you can handle yours?`,
        url,
      })
    } else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [roast])

  if (loading) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
        <Flame className="size-16 text-flame animate-flame-pulse" />
        <Spinner className="size-8 text-flame" />
        <p className="animate-typewriter text-lg font-medium text-muted-foreground">
          {LOADING_MESSAGES[loadingMsg]}
        </p>
      </div>
    )
  }

  if (!roast) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg text-muted-foreground">Roast not found</p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center px-4 py-8">
      {/* Roast Card */}
      <div ref={cardRef} className="w-full max-w-lg">
        <Card className="border-flame/30 bg-card overflow-hidden">
          <div className="bg-flame/10 px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{roast.name}'s Roast</h2>
              <Badge className="bg-flame text-flame-foreground border-0">
                {roast.personality_type}
              </Badge>
            </div>
          </div>
          <CardContent className="pt-4">
            <p className="text-base leading-relaxed whitespace-pre-wrap">
              {displayedText}
              {displayedText.length < roast.roast_text.length && (
                <span className="animate-flame-pulse text-flame">|</span>
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex w-full max-w-lg flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="border-flame/30 hover:bg-flame/10"
            onClick={() => setShowShare(!showShare)}
          >
            <UserPlus className="size-4" /> Roast a Friend
          </Button>
          <Button
            variant="outline"
            className="border-flame/30 hover:bg-flame/10"
            onClick={handleDownloadCard}
          >
            <Download className="size-4" /> Save Card
          </Button>
        </div>
        <Button
          className="bg-flame hover:bg-flame/90 text-flame-foreground"
          onClick={handleShareNative}
        >
          <Share2 className="size-4" /> Share My Roast
        </Button>
      </div>

      {/* Share to Friend Panel */}
      {showShare && (
        <Card className="mt-4 w-full max-w-lg border-flame/20 animate-slide-up">
          <CardContent className="pt-6">
            <h3 className="mb-3 font-semibold">Send to a friend</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              They'll see a teaser of your roast and get prompted to take
              the quiz themselves.
            </p>
            <div className="flex gap-2">
              <Input
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                placeholder="Friend's name"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleShareToFriend()
                }}
              />
              <Button
                onClick={handleShareToFriend}
                disabled={!friendName.trim()}
                className="bg-flame hover:bg-flame/90 text-flame-foreground shrink-0"
              >
                Generate Link
              </Button>
            </div>
            {shareLink && (
              <div className="mt-3 flex items-center gap-2">
                <code className="flex-1 truncate rounded bg-muted px-2 py-1 text-xs">
                  {shareLink}
                </code>
                <Button size="sm" variant="outline" onClick={handleCopyLink}>
                  {copied ? "Copied!" : <Copy className="size-3" />}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
