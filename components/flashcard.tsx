"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FlashcardProps {
  question: string
  answer: string
}

export function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="perspective-1000 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ perspective: "1000px" }}
    >
      <div
        className={cn(
          "relative w-full h-80 transition-transform duration-500 preserve-3d",
          isFlipped && "rotate-y-180",
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front of card (Question) */}
        <Card
          className={cn(
            "absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 bg-card border-2",
            !isFlipped ? "border-primary" : "border-border",
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wide">Question</p>
            <p className="text-xl font-medium text-balance">{question}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-8">Click to reveal answer</p>
        </Card>

        {/* Back of card (Answer) */}
        <Card
          className={cn(
            "absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 bg-primary/5 border-2",
            isFlipped ? "border-primary" : "border-border",
          )}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="text-center">
            <p className="text-sm text-primary mb-4 uppercase tracking-wide font-semibold">Answer</p>
            <p className="text-lg text-balance leading-relaxed">{answer}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-8">Click to see question</p>
        </Card>
      </div>
    </div>
  )
}
