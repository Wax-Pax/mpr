"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { FileText, Download, Share2, BookmarkPlus, Sparkles } from "lucide-react"

export default function NotesPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [documentInfo, setDocumentInfo] = useState<any>(null)

  useEffect(() => {
    // Simulate loading and get document info
    const docInfo = localStorage.getItem("currentDocument")
    if (docInfo) {
      setDocumentInfo(JSON.parse(docInfo))
    }

    // Simulate AI generation
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }, [])

  // Mock AI-generated notes
  const notes = {
    title: "Introduction to Thermodynamics",
    sections: [
      {
        heading: "Key Concepts",
        content: [
          "Thermodynamics is the branch of physics that deals with heat, work, and temperature, and their relation to energy, entropy, and the physical properties of matter and radiation.",
          "The field of thermodynamics is built upon four fundamental laws that describe how these quantities behave under various circumstances.",
        ],
      },
      {
        heading: "The Four Laws of Thermodynamics",
        content: [
          "**Zeroth Law**: If two systems are in thermal equilibrium with a third system, they are in thermal equilibrium with each other. This law establishes temperature as a fundamental property.",
          "**First Law**: Energy cannot be created or destroyed, only transformed from one form to another. This is also known as the law of conservation of energy. Mathematically: ΔU = Q - W",
          "**Second Law**: The entropy of an isolated system always increases over time. Heat naturally flows from hot to cold objects, and this process is irreversible.",
          "**Third Law**: As temperature approaches absolute zero, the entropy of a perfect crystal approaches zero. This law establishes absolute zero as a theoretical limit.",
        ],
      },
      {
        heading: "Important Definitions",
        content: [
          "**System**: The part of the universe being studied, separated from surroundings by boundaries.",
          "**Surroundings**: Everything outside the system that can interact with it.",
          "**Internal Energy (U)**: The total energy contained within a system, including kinetic and potential energy of molecules.",
          "**Heat (Q)**: Energy transferred between systems due to temperature difference.",
          "**Work (W)**: Energy transferred when a force moves an object through a distance.",
          "**Entropy (S)**: A measure of disorder or randomness in a system.",
        ],
      },
      {
        heading: "Types of Thermodynamic Processes",
        content: [
          "**Isothermal Process**: Temperature remains constant (ΔT = 0)",
          "**Adiabatic Process**: No heat exchange with surroundings (Q = 0)",
          "**Isobaric Process**: Pressure remains constant (ΔP = 0)",
          "**Isochoric Process**: Volume remains constant (ΔV = 0)",
        ],
      },
      {
        heading: "Applications",
        content: [
          "Thermodynamics has wide-ranging applications in engineering, chemistry, and biology:",
          "• Heat engines and refrigerators",
          "• Power plants and energy conversion",
          "• Chemical reactions and equilibrium",
          "• Biological processes and metabolism",
          "• Climate science and atmospheric physics",
        ],
      },
    ],
    keyTakeaways: [
      "Energy is conserved but entropy always increases in isolated systems",
      "Temperature is a fundamental property that determines thermal equilibrium",
      "Thermodynamic processes can be classified based on which properties remain constant",
      "The laws of thermodynamics govern all energy transformations in the universe",
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">AI-Generated Notes</h1>
              {documentInfo && (
                <p className="text-muted-foreground">
                  Generated from: <span className="font-medium">{documentInfo.name}</span>
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <Card className="p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                <p className="text-lg font-medium">Generating your notes with AI...</p>
              </div>
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-8 w-2/3 mt-8" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Notes Content */}
            <div className="lg:col-span-3">
              <Card className="p-8">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                    <Badge variant="secondary">AI Generated</Badge>
                  </div>
                  <h2 className="text-3xl font-bold mb-2">{notes.title}</h2>
                </div>

                <div className="prose prose-invert max-w-none">
                  {notes.sections.map((section, index) => (
                    <div key={index} className="mb-8">
                      <h3 className="text-2xl font-semibold mb-4 text-foreground">{section.heading}</h3>
                      <div className="space-y-3">
                        {section.content.map((paragraph, pIndex) => (
                          <p key={pIndex} className="text-foreground/90 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Key Takeaways */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Key Takeaways</h3>
                <ul className="space-y-3">
                  {notes.keyTakeaways.map((takeaway, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-foreground/90">{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                    <a href="/flashcards">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Flashcards
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                    <a href="/quiz">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Take a Quiz
                    </a>
                  </Button>
                </div>
              </Card>

              {/* Document Info */}
              {documentInfo && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Document Info</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">File Size</p>
                      <p className="font-medium">{(documentInfo.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Uploaded</p>
                      <p className="font-medium">{new Date(documentInfo.uploadedAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Processing Time</p>
                      <p className="font-medium">1.5 seconds</p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
