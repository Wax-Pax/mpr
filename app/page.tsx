"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { FileUpload } from "@/components/file-upload"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, BookOpen, CreditCard, Trophy } from "lucide-react"

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const router = useRouter()

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
  }

  const handleGenerate = async () => {
    if (!selectedFile) return

    setIsProcessing(true)

    // Simulate file processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Store file info in localStorage for demo purposes
    localStorage.setItem(
      "currentDocument",
      JSON.stringify({
        name: selectedFile.name,
        size: selectedFile.size,
        uploadedAt: new Date().toISOString(),
      }),
    )

    setIsProcessing(false)
    router.push("/notes")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 text-balance">Transform Your Study Materials with AI</h1>
            <p className="text-xl text-muted-foreground text-balance">
              Upload your documents and get instant notes, flashcards, and personalized quizzes
            </p>
          </div>

          {/* Upload Section */}
          <div className="mb-12">
            <FileUpload onFileSelect={handleFileSelect} />

            {selectedFile && (
              <div className="mt-6 flex justify-center">
                <Button size="lg" onClick={handleGenerate} disabled={isProcessing} className="gap-2">
                  <Sparkles className="w-5 h-5" />
                  {isProcessing ? "Processing..." : "Generate Study Materials"}
                </Button>
              </div>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI-Generated Notes</h3>
              <p className="text-sm text-muted-foreground">
                Get comprehensive, well-structured notes extracted from your study materials
              </p>
            </Card>

            <Card className="p-6">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Flashcards</h3>
              <p className="text-sm text-muted-foreground">
                Interactive flashcards with questions and AI-generated answers for quick revision
              </p>
            </Card>

            <Card className="p-6">
              <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-chart-3" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Adaptive Quizzes</h3>
              <p className="text-sm text-muted-foreground">
                Test your knowledge with personalized quizzes based on your uploaded content
              </p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
