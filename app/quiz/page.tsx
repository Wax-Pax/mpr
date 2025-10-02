"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { Sparkles, Trophy, CheckCircle2, XCircle, RotateCcw, ArrowRight } from "lucide-react"

interface Question {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export default function QuizPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [quizStarted, setQuizStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)

  useEffect(() => {
    // Simulate AI generation
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }, [])

  // Mock AI-generated quiz questions
  const questions: Question[] = [
    {
      question: "What does the First Law of Thermodynamics state?",
      options: [
        "Energy can be created but not destroyed",
        "Energy cannot be created or destroyed, only transformed",
        "Heat always flows from cold to hot",
        "Entropy always decreases",
      ],
      correctAnswer: 1,
      explanation:
        "The First Law of Thermodynamics is the law of conservation of energy, stating that energy cannot be created or destroyed, only transformed from one form to another.",
    },
    {
      question: "In an isothermal process, which property remains constant?",
      options: ["Pressure", "Volume", "Temperature", "Entropy"],
      correctAnswer: 2,
      explanation:
        "An isothermal process is defined as one where temperature remains constant throughout the process (ΔT = 0).",
    },
    {
      question: "What is entropy a measure of?",
      options: [
        "Temperature of a system",
        "Disorder or randomness in a system",
        "Total energy in a system",
        "Pressure in a system",
      ],
      correctAnswer: 1,
      explanation:
        "Entropy is a measure of disorder or randomness in a system. According to the Second Law, entropy of an isolated system always increases.",
    },
    {
      question: "In an adiabatic process, what is equal to zero?",
      options: ["Work done", "Heat exchange", "Temperature change", "Pressure change"],
      correctAnswer: 1,
      explanation:
        "An adiabatic process is one where no heat is exchanged between the system and surroundings (Q = 0). All energy changes come from work.",
    },
    {
      question: "What does the Zeroth Law of Thermodynamics establish?",
      options: [
        "The concept of absolute zero",
        "The concept of entropy",
        "The concept of temperature and thermal equilibrium",
        "The concept of work",
      ],
      correctAnswer: 2,
      explanation:
        "The Zeroth Law establishes temperature as a fundamental property by stating that systems in thermal equilibrium with a third system are in equilibrium with each other.",
    },
  ]

  const handleStartQuiz = () => {
    setQuizStarted(true)
    setAnswers(new Array(questions.length).fill(null))
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswer
    setAnswers(newAnswers)
    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const handleRetakeQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setAnswers(new Array(questions.length).fill(null))
    setQuizCompleted(false)
    setQuizStarted(false)
  }

  const calculateScore = () => {
    return answers.filter((answer, index) => answer === questions[index].correctAnswer).length
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  <p className="text-lg font-medium">Generating your quiz with AI...</p>
                </div>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-8 h-8 text-chart-3" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Ready to Test Your Knowledge?</h1>
              <p className="text-muted-foreground mb-8">
                This quiz contains {questions.length} questions based on your uploaded study material. Take your time
                and good luck!
              </p>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-2xl font-bold mb-1">{questions.length}</p>
                  <p className="text-sm text-muted-foreground">Questions</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-2xl font-bold mb-1">~10</p>
                  <p className="text-sm text-muted-foreground">Minutes</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-2xl font-bold mb-1">70%</p>
                  <p className="text-sm text-muted-foreground">Pass Score</p>
                </div>
              </div>
              <Button size="lg" onClick={handleStartQuiz} className="gap-2">
                <Sparkles className="w-5 h-5" />
                Start Quiz
              </Button>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  if (quizCompleted) {
    const score = calculateScore()
    const percentage = Math.round((score / questions.length) * 100)
    const passed = percentage >= 70

    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div
                className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6",
                  passed ? "bg-chart-3/10" : "bg-destructive/10",
                )}
              >
                {passed ? (
                  <Trophy className="w-10 h-10 text-chart-3" />
                ) : (
                  <XCircle className="w-10 h-10 text-destructive" />
                )}
              </div>
              <h1 className="text-3xl font-bold mb-2">{passed ? "Congratulations!" : "Keep Practicing!"}</h1>
              <p className="text-muted-foreground mb-8">
                {passed
                  ? "You've passed the quiz with flying colors!"
                  : "Don't worry, review the material and try again."}
              </p>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-3xl font-bold mb-1">{percentage}%</p>
                  <p className="text-sm text-muted-foreground">Your Score</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-3xl font-bold mb-1">
                    {score}/{questions.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Correct Answers</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-3xl font-bold mb-1">{questions.length - score}</p>
                  <p className="text-sm text-muted-foreground">Incorrect</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-semibold text-left">Review Your Answers</h3>
                {questions.map((q, index) => {
                  const isCorrect = answers[index] === q.correctAnswer
                  return (
                    <Card key={index} className="p-4 text-left">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-chart-3" />
                          ) : (
                            <XCircle className="w-5 h-5 text-destructive" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium mb-2">
                            {index + 1}. {q.question}
                          </p>
                          <p className="text-sm text-muted-foreground mb-1">
                            Your answer: {answers[index] !== null ? q.options[answers[index]!] : "Not answered"}
                          </p>
                          {!isCorrect && (
                            <p className="text-sm text-chart-3">Correct answer: {q.options[q.correctAnswer]}</p>
                          )}
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>

              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={handleRetakeQuiz} className="gap-2 bg-transparent">
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </Button>
                <Button asChild>
                  <a href="/dashboard">Back to Dashboard</a>
                </Button>
              </div>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const isCorrect = selectedAnswer === currentQ.correctAnswer

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Progress */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Question Progress</span>
              <Badge variant="secondary">
                {currentQuestion + 1} / {questions.length}
              </Badge>
            </div>
            <Progress value={progress} className="h-2" />
          </Card>

          {/* Question Card */}
          <Card className="p-8">
            <div className="mb-6">
              <Badge variant="outline" className="mb-4">
                Question {currentQuestion + 1}
              </Badge>
              <h2 className="text-2xl font-semibold text-balance">{currentQ.question}</h2>
            </div>

            <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswerSelect(Number(value))}>
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer",
                      selectedAnswer === index
                        ? showResult
                          ? index === currentQ.correctAnswer
                            ? "border-chart-3 bg-chart-3/5"
                            : "border-destructive bg-destructive/5"
                          : "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50",
                      showResult && index === currentQ.correctAnswer && "border-chart-3 bg-chart-3/5",
                    )}
                  >
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showResult} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                    {showResult && index === currentQ.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-chart-3" />
                    )}
                    {showResult && selectedAnswer === index && index !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                ))}
              </div>
            </RadioGroup>

            {showResult && (
              <div className={cn("mt-6 p-4 rounded-lg", isCorrect ? "bg-chart-3/10" : "bg-destructive/10")}>
                <p className={cn("font-semibold mb-2", isCorrect ? "text-chart-3" : "text-destructive")}>
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm">{currentQ.explanation}</p>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              {!showResult ? (
                <Button onClick={handleSubmitAnswer} disabled={selectedAnswer === null} className="gap-2">
                  Submit Answer
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button onClick={handleNextQuestion} className="gap-2">
                  {currentQuestion < questions.length - 1 ? "Next Question" : "View Results"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
