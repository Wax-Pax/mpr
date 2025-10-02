"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  CreditCard,
  FileText,
  Search,
  Calendar,
  Clock,
  Eye,
  Trash2,
  Download,
  MoreVertical,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface LibraryItem {
  id: string
  title: string
  type: "notes" | "flashcards" | "document"
  subject: string
  createdAt: string
  lastAccessed: string
  itemCount?: number
}

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // Mock library data
  const libraryItems: LibraryItem[] = [
    {
      id: "1",
      title: "Introduction to Thermodynamics",
      type: "notes",
      subject: "Physics",
      createdAt: "2024-01-15",
      lastAccessed: "2 hours ago",
    },
    {
      id: "2",
      title: "Thermodynamics Flashcards",
      type: "flashcards",
      subject: "Physics",
      createdAt: "2024-01-15",
      lastAccessed: "2 hours ago",
      itemCount: 8,
    },
    {
      id: "3",
      title: "Cell Biology Notes",
      type: "notes",
      subject: "Biology",
      createdAt: "2024-01-14",
      lastAccessed: "1 day ago",
    },
    {
      id: "4",
      title: "Cell Structure Flashcards",
      type: "flashcards",
      subject: "Biology",
      createdAt: "2024-01-14",
      lastAccessed: "1 day ago",
      itemCount: 12,
    },
    {
      id: "5",
      title: "Organic Chemistry Reactions",
      type: "notes",
      subject: "Chemistry",
      createdAt: "2024-01-13",
      lastAccessed: "2 days ago",
    },
    {
      id: "6",
      title: "Chemistry Reactions Flashcards",
      type: "flashcards",
      subject: "Chemistry",
      createdAt: "2024-01-13",
      lastAccessed: "2 days ago",
      itemCount: 15,
    },
    {
      id: "7",
      title: "World War II History",
      type: "notes",
      subject: "History",
      createdAt: "2024-01-12",
      lastAccessed: "3 days ago",
    },
    {
      id: "8",
      title: "WWII Timeline Flashcards",
      type: "flashcards",
      subject: "History",
      createdAt: "2024-01-12",
      lastAccessed: "3 days ago",
      itemCount: 10,
    },
    {
      id: "9",
      title: "Calculus Fundamentals",
      type: "document",
      subject: "Mathematics",
      createdAt: "2024-01-11",
      lastAccessed: "4 days ago",
    },
    {
      id: "10",
      title: "Calculus Formulas",
      type: "notes",
      subject: "Mathematics",
      createdAt: "2024-01-11",
      lastAccessed: "4 days ago",
    },
  ]

  const filteredItems = libraryItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const notesItems = filteredItems.filter((item) => item.type === "notes")
  const flashcardItems = filteredItems.filter((item) => item.type === "flashcards")
  const documentItems = filteredItems.filter((item) => item.type === "document")

  const getItemIcon = (type: string) => {
    switch (type) {
      case "notes":
        return <BookOpen className="w-5 h-5 text-primary" />
      case "flashcards":
        return <CreditCard className="w-5 h-5 text-accent" />
      case "document":
        return <FileText className="w-5 h-5 text-chart-3" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getItemBgColor = (type: string) => {
    switch (type) {
      case "notes":
        return "bg-primary/10"
      case "flashcards":
        return "bg-accent/10"
      case "document":
        return "bg-chart-3/10"
      default:
        return "bg-muted"
    }
  }

  const LibraryItemCard = ({ item }: { item: LibraryItem }) => (
    <Card className="p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg ${getItemBgColor(item.type)} flex items-center justify-center`}>
          {getItemIcon(item.type)}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="w-4 h-4 mr-2" />
              View
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Download className="w-4 h-4 mr-2" />
              Download
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="font-semibold mb-2 text-balance">{item.title}</h3>

      <div className="flex items-center gap-2 mb-4">
        <Badge variant="secondary">{item.subject}</Badge>
        {item.itemCount && <Badge variant="outline">{item.itemCount} cards</Badge>}
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{new Date(item.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{item.lastAccessed}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
          <a href={item.type === "notes" ? "/notes" : item.type === "flashcards" ? "/flashcards" : "#"}>
            <Eye className="w-4 h-4 mr-2" />
            Open {item.type === "flashcards" ? "Flashcards" : "Notes"}
          </a>
        </Button>
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Study Library</h1>
          <p className="text-muted-foreground">Access all your notes, flashcards, and documents in one place</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Items</p>
                <p className="text-2xl font-bold">{libraryItems.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Notes</p>
                <p className="text-2xl font-bold">{notesItems.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Flashcard Sets</p>
                <p className="text-2xl font-bold">{flashcardItems.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Documents</p>
                <p className="text-2xl font-bold">{documentItems.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-chart-3" />
              </div>
            </div>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search your library..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All ({filteredItems.length})</TabsTrigger>
            <TabsTrigger value="notes">Notes ({notesItems.length})</TabsTrigger>
            <TabsTrigger value="flashcards">Flashcards ({flashcardItems.length})</TabsTrigger>
            <TabsTrigger value="documents">Documents ({documentItems.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {filteredItems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No items found. Try a different search term.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <LibraryItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="notes" className="space-y-6">
            {notesItems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No notes found.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notesItems.map((item) => (
                  <LibraryItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="flashcards" className="space-y-6">
            {flashcardItems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No flashcard sets found.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {flashcardItems.map((item) => (
                  <LibraryItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            {documentItems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No documents found.</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documentItems.map((item) => (
                  <LibraryItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
