
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ROAST_QUESTIONS, type Question } from '@/lib/questions';

/** True when the answer is custom ("Other") — not one of the preset options (including empty string after picking Other). */
function isOtherAnswer(q: Question, answer: string | undefined): boolean {
  if (!q.allowOther || q.type !== 'choice') return false;
  if (answer === undefined) return false;
  const opts = q.options ?? [];
  return !opts.includes(answer);
}
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Flame, Loader2 } from 'lucide-react';
import { generatePersonalRoast } from '@/ai/flows/generate-personal-roast';
import { useToast } from '@/hooks/use-toast';

export default function RoastPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0); 
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const totalSteps = ROAST_QUESTIONS.length + 2;
  const progress = ((step + 1) / totalSteps) * 100;

  const currentQuestion =
    step > 0 && step <= ROAST_QUESTIONS.length ? ROAST_QUESTIONS[step - 1] : null;
  const isAdditionalNotesStep = step === ROAST_QUESTIONS.length + 1;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      submitRoast();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const submitRoast = async () => {
    if (loading) return;
    setLoading(true);
    
    try {
      const formattedAnswers = ROAST_QUESTIONS.map(q => ({
        question: q.question,
        answer: answers[q.id] || 'Prefer not to say'
      }));

      const trimmedNotes = additionalNotes.trim();
      const result = await generatePersonalRoast({
        userName: name,
        answers: formattedAnswers,
        ...(trimmedNotes.length > 0 ? {additionalNotes: trimmedNotes} : {}),
      });

      const roastId = Math.random().toString(36).substring(7);
      localStorage.setItem(`roast_${roastId}`, JSON.stringify({
        id: roastId,
        name,
        roast: result.roast,
        personalityType: result.personalityType,
        timestamp: new Date().toISOString()
      }));

      // Small delay to ensure localStorage is settled
      setTimeout(() => {
        router.push(`/result/${roastId}`);
      }, 100);
      
    } catch (error: any) {
      console.error(error);
      setLoading(false);
      toast({
        variant: "destructive",
        title: "Roast Failed",
        description: error?.message || "The AI is too stunned to insult you right now. Try again.",
      });
    }
  };

  const canContinue = () => {
    if (step === 0) return name.trim().length > 0;
    if (isAdditionalNotesStep) return true;
    if (currentQuestion) {
      return answers[currentQuestion.id] && answers[currentQuestion.id].trim().length > 0;
    }
    return true;
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
          <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold italic">Cooking up something truly mean...</h2>
          <p className="text-muted-foreground animate-bounce">it's going to hurt</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col max-w-xl mx-auto w-full p-6 py-12">
      <div className="mb-12 space-y-4">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between items-center text-xs font-medium text-muted-foreground uppercase tracking-widest">
          <span>Step {step + 1} of {totalSteps}</span>
          <span className="text-primary font-bold">{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {step === 0 ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold leading-tight">First, what's your name?</h2>
                  <p className="text-muted-foreground">So we know who to humiliate.</p>
                </div>
                <Input
                  autoFocus
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 text-xl bg-secondary/50 border-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                  onKeyDown={(e) => e.key === 'Enter' && canContinue() && handleNext()}
                />
              </div>
            ) : isAdditionalNotesStep ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold leading-tight">
                    Anything else we should know?
                  </h2>
                  <p className="text-muted-foreground">
                    Optional—dump hobbies, habits, secrets, or context. The more you write, the more
                    specific the roast.
                  </p>
                </div>
                <Textarea
                  autoFocus
                  placeholder={
                    'e.g. I quote The Office in every conversation, I dodge phone calls, I swear I am low-maintenance…'
                  }
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  className="min-h-[140px] text-lg bg-secondary/50 border-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl resize-y"
                />
              </div>
            ) : currentQuestion ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold leading-tight">{currentQuestion.question}</h2>
                </div>
                
                {currentQuestion.type === 'choice' ? (
                  <div className="grid grid-cols-1 gap-3">
                    {currentQuestion.options?.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setAnswers({ ...answers, [currentQuestion.id]: option });
                          setTimeout(handleNext, 200);
                        }}
                        className={`p-4 text-left rounded-xl transition-all border-2 ${
                          answers[currentQuestion.id] === option &&
                          !isOtherAnswer(currentQuestion, answers[currentQuestion.id])
                            ? 'bg-primary/10 border-primary text-primary font-bold shadow-lg shadow-primary/10'
                            : 'bg-secondary/40 border-transparent hover:bg-secondary/60 text-foreground'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                    {currentQuestion.allowOther ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setAnswers({ ...answers, [currentQuestion.id]: '' })
                          }
                          className={`p-4 text-left rounded-xl transition-all border-2 ${
                            isOtherAnswer(currentQuestion, answers[currentQuestion.id])
                              ? 'bg-primary/10 border-primary text-primary font-bold shadow-lg shadow-primary/10'
                              : 'bg-secondary/40 border-transparent hover:bg-secondary/60 text-foreground'
                          }`}
                        >
                          Other
                        </button>
                        {isOtherAnswer(currentQuestion, answers[currentQuestion.id]) ? (
                          <Input
                            autoFocus
                            placeholder={currentQuestion.placeholder ?? 'Your answer…'}
                            value={answers[currentQuestion.id] ?? ''}
                            onChange={(e) =>
                              setAnswers({
                                ...answers,
                                [currentQuestion.id]: e.target.value,
                              })
                            }
                            className="h-14 text-xl bg-secondary/50 border-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                            onKeyDown={(e) =>
                              e.key === 'Enter' && canContinue() && handleNext()
                            }
                          />
                        ) : null}
                      </>
                    ) : null}
                  </div>
                ) : (
                  <Input
                    autoFocus
                    placeholder={currentQuestion.placeholder}
                    value={answers[currentQuestion.id] || ''}
                    onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: e.target.value })}
                    className="h-14 text-xl bg-secondary/50 border-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                    onKeyDown={(e) => e.key === 'Enter' && canContinue() && handleNext()}
                  />
                )}
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={step === 0}
          className="rounded-full"
        >
          <ChevronLeft className="mr-2 w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canContinue()}
          className="rounded-full px-8 h-12 font-bold group"
        >
          {step === totalSteps - 1 ? 'Finish & Roast Me' : 'Next'}
          {step === totalSteps - 1 ? (
            <Flame className="ml-2 w-4 h-4" />
          ) : (
            <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          )}
        </Button>
      </div>
    </div>
  );
}
