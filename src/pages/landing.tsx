import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Flame, Share2, Swords } from "lucide-react"

const EXAMPLE_ROASTS = [
  {
    name: "S***a",
    personalityType: "The Chronic Canceler",
    text: "You're the person who RSVPs with enthusiasm and then ghosts with the energy of a disappearing magician. Your friends have started planning around your absence because, let's be real, you were never coming. Your most used emoji is probably the 'sorry' face, and your Spotify playlist is just sad indie songs about being alone — which tracks, since you're always by yourself after bailing on everyone.",
  },
  {
    name: "M***k",
    personalityType: "Main Character Delusion",
    text: "You walk into every room like there's a camera crew following you, but the only thing following you is your own reflection in every mirror you pass. You post on Instagram like it's a full-time job and your friends come to you for gossip because you're the human equivalent of a group chat notification. You think you're the funny one, but your humor is just loud confidence with nothing backing it up.",
  },
  {
    name: "J***e",
    personalityType: "The Overthinking Overachiever",
    text: "You're the mom of the group who stress-bakes at 2 AM because someone said 'maybe' instead of 'yes.' Your friends come to you for advice, which you give in bullet-point format with a follow-up email. You couldn't decide what to wear so you bought three outfits and still showed up late. Your most used emoji is the thinking face, which is fitting because you've never had a spontaneous thought in your life.",
  },
]

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh flex-col">
      {/* Hero */}
      <section className="relative flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--flame)/10%_0%,_transparent_70%)]" />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <Flame className="size-8 text-flame animate-flame-pulse" />
            <span className="text-sm font-medium tracking-widest text-flame uppercase">
              RoastMe
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Find out what your friends{" "}
            <span className="text-flame">really</span> think of you
          </h1>

          <p className="max-w-md text-lg text-muted-foreground">
            Answer a few fun questions. Get a savage AI roast. Share it with
            friends and watch them get roasted too.
          </p>

          <Button
            size="lg"
            className="mt-2 h-12 px-8 text-lg font-bold bg-flame hover:bg-flame/90 text-flame-foreground"
            onClick={() => navigate("/quiz")}
          >
            <Flame className="size-5" />
            Roast Me
          </Button>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Share2 className="size-4" /> Share with friends
            </span>
            <span className="flex items-center gap-1.5">
              <Swords className="size-4" /> Battle mode
            </span>
          </div>
        </div>
      </section>

      {/* Example Roasts */}
      <section className="border-t bg-card/50 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight">
            See what others got roasted
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EXAMPLE_ROASTS.map((roast, i) => (
              <Card
                key={i}
                className="relative overflow-hidden border-flame/20 bg-card transition-transform hover:scale-[1.02]"
              >
                <CardContent className="pt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-lg font-bold">{roast.name}</span>
                    <Badge
                      variant="secondary"
                      className="bg-flame/10 text-flame border-flame/20"
                    >
                      {roast.personalityType}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {roast.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t px-4 py-12 text-center">
        <p className="mb-4 text-muted-foreground">
          No sign-up required. Takes under 2 minutes.
        </p>
        <Button
          size="lg"
          className="bg-flame hover:bg-flame/90 text-flame-foreground"
          onClick={() => navigate("/quiz")}
        >
          <Flame className="size-5" />
          Get Roasted Now
        </Button>
      </section>
    </div>
  )
}
