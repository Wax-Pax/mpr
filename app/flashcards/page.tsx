"use client"

import { cn } from "@/lib/utils"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Flashcard } from "@/components/flashcard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { ChevronLeft, ChevronRight, Shuffle, Sparkles, RotateCcw } from "lucide-react"

export default function FlashcardsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [reviewedCards, setReviewedCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    // Simulate AI generation
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }, [])

  // Mock AI-generated flashcards
  const flashcards = [
    {
      question: "What is the First Law of Thermodynamics?",
      answer:
        "Energy cannot be created or destroyed, only transformed from one form to another. This is the law of conservation of energy, expressed as ΔU = Q - W, where ΔU is change in internal energy, Q is heat added, and W is work done.",
    },
    {
      question: "Define entropy in thermodynamics.",
      answer:
        "Entropy is a measure of disorder or randomness in a system. According to the Second Law of Thermodynamics, the entropy of an isolated system always increases over time, making processes irreversible.",
    },
    {
      question: "What is an isothermal process?",
      answer:
        "An isothermal process is a thermodynamic process in which the temperature remains constant (ΔT = 0). During this process, any heat added to the system is used to do work, maintaining constant temperature.",
    },
    {
      question: "Explain the Zeroth Law of Thermodynamics.",
      answer:
        "If two systems are in thermal equilibrium with a third system, they are in thermal equilibrium with each other. This law establishes temperature as a fundamental and measurable property of matter.",
    },
    {
      question: "What is the difference between heat and temperature?",
      answer:
        "Heat is the transfer of thermal energy between systems due to a temperature difference, measured in joules. Temperature is a measure of the average kinetic energy of particles in a substance, measured in degrees or kelvin.",
    },
    {
      question: "Define an adiabatic process.",
      answer:
        "An adiabatic process is one in which no heat is exchanged between the system and its surroundings (Q = 0). All energy changes come from work done on or by the system, causing temperature changes.",
    },
    {
      question: "What does the Third Law of Thermodynamics state?",
      answer:
        "As temperature approaches absolute zero (0 Kelvin), the entropy of a perfect crystal approaches zero. This establishes absolute zero as a theoretical limit that cannot be reached in practice.",
    },
    {
      question: "What is internal energy?",
      answer:
        "Internal energy (U) is the total energy contained within a system, including the kinetic energy of molecular motion and the potential energy of molecular interactions. It's a state function that depends only on the current state of the system.",
    },
  ]

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setReviewedCards(new Set(reviewedCards).add(currentIndex))
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleShuffle = () => {
    const randomIndex = Math.floor(Math.random() * flashcards.length)
    setCurrentIndex(randomIndex)
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setReviewedCards(new Set())
  }

  const progress = ((reviewedCards.size + 1) / flashcards.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">AI-Generated Flashcards</h1>
          <p className="text-muted-foreground">Click on any card to flip and reveal the answer</p>
        </div>

        {isLoading ? (
          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  <p className="text-lg font-medium">Generating your flashcards with AI...</p>
                </div>
                <Skeleton className="h-64 w-full" />
              </div>
            </Card>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Progress Bar */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Progress</span>
                <Badge variant="secondary">
                  {reviewedCards.size + 1} / {flashcards.length}
                </Badge>
              </div>
              <Progress value={progress} className="h-2" />
            </Card>

            {/* Flashcard */}
            <Flashcard question={flashcards[currentIndex].question} answer={flashcards[currentIndex].answer} />

            {/* Navigation Controls */}
            <div className="flex items-center justify-between gap-4">
              <Button variant="outline" onClick={handlePrevious} disabled={currentIndex === 0}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleShuffle}>
                  <Shuffle className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>

              <Button variant="outline" onClick={handleNext} disabled={currentIndex === flashcards.length - 1}>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Card Grid Preview */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">All Cards</h3>
              <div className="grid grid-cols-8 gap-2">
                {flashcards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "aspect-square rounded-lg border-2 transition-colors",
                      index === currentIndex
                        ? "bg-primary border-primary"
                        : reviewedCards.has(index)
                          ? "bg-muted border-muted"
                          : "bg-card border-border hover:border-primary/50",
                    )}
                  >
                    <span className="sr-only">Card {index + 1}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
