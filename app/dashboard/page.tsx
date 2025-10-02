"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, CreditCard, Trophy, TrendingUp, Clock, Target, Award, Calendar } from "lucide-react"

export default function DashboardPage() {
  // Mock student data
  const studentData = {
    name: "Alex Johnson",
    email: "alex.johnson@university.edu",
    studentId: "STU-2024-001",
    enrollmentDate: "September 2024",
    totalDocuments: 12,
    notesGenerated: 24,
    flashcardsCreated: 156,
    quizzesTaken: 18,
    averageScore: 87,
    studyStreak: 7,
    totalStudyTime: "42h 30m",
    upcomingGoals: 3,
  }

  const recentActivity = [
    { type: "quiz", title: "Biology Chapter 5 Quiz", score: 92, date: "2 hours ago" },
    { type: "notes", title: "Physics Notes - Thermodynamics", date: "5 hours ago" },
    { type: "flashcards", title: "Chemistry Flashcards", count: 24, date: "1 day ago" },
    { type: "quiz", title: "History Midterm Practice", score: 85, date: "2 days ago" },
  ]

  const subjectProgress = [
    { subject: "Biology", progress: 85, color: "bg-chart-1" },
    { subject: "Physics", progress: 72, color: "bg-chart-2" },
    { subject: "Chemistry", progress: 90, color: "bg-chart-3" },
    { subject: "History", progress: 68, color: "bg-chart-4" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {studentData.name}!</h1>
          <p className="text-muted-foreground">Here's your learning progress and activity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <Badge variant="secondary">{studentData.totalDocuments}</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-1">{studentData.notesGenerated}</h3>
            <p className="text-sm text-muted-foreground">Notes Generated</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-accent" />
              </div>
              <Badge variant="secondary">{studentData.flashcardsCreated}</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-1">{studentData.flashcardsCreated}</h3>
            <p className="text-sm text-muted-foreground">Flashcards Created</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-chart-3" />
              </div>
              <Badge variant="secondary">{studentData.quizzesTaken}</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-1">{studentData.averageScore}%</h3>
            <p className="text-sm text-muted-foreground">Average Quiz Score</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-chart-4" />
              </div>
              <Badge variant="secondary">{studentData.studyStreak} days</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-1">{studentData.totalStudyTime}</h3>
            <p className="text-sm text-muted-foreground">Total Study Time</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Student Info & Progress */}
          <div className="lg:col-span-2 space-y-6">
            {/* Student Information */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Student Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Student ID</p>
                  <p className="font-medium">{studentData.studentId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-medium">{studentData.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Enrollment Date</p>
                  <p className="font-medium">{studentData.enrollmentDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Study Streak</p>
                  <p className="font-medium">{studentData.studyStreak} days 🔥</p>
                </div>
              </div>
            </Card>

            {/* Subject Progress */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Subject Progress
              </h2>
              <div className="space-y-4">
                {subjectProgress.map((subject) => (
                  <div key={subject.subject}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{subject.subject}</span>
                      <span className="text-sm text-muted-foreground">{subject.progress}%</span>
                    </div>
                    <Progress value={subject.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Recent Activity
              </h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        activity.type === "quiz"
                          ? "bg-chart-3/10"
                          : activity.type === "notes"
                            ? "bg-primary/10"
                            : "bg-accent/10"
                      }`}
                    >
                      {activity.type === "quiz" && <Trophy className="w-5 h-5 text-chart-3" />}
                      {activity.type === "notes" && <BookOpen className="w-5 h-5 text-primary" />}
                      {activity.type === "flashcards" && <CreditCard className="w-5 h-5 text-accent" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium mb-1">{activity.title}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {"score" in activity && <Badge variant="secondary">Score: {activity.score}%</Badge>}
                        {"count" in activity && <Badge variant="secondary">{activity.count} cards</Badge>}
                        <span>{activity.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Quick Stats */}
          <div className="space-y-6">
            {/* Study Goals */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Study Goals
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Weekly Quiz Target</span>
                    <Badge>5/7</Badge>
                  </div>
                  <Progress value={71} className="h-2" />
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Flashcard Reviews</span>
                    <Badge>45/50</Badge>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Study Hours</span>
                    <Badge>8/10</Badge>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Recent Achievements
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <div className="w-10 h-10 rounded-full bg-chart-3/20 flex items-center justify-center">🏆</div>
                  <div>
                    <p className="font-medium text-sm">Quiz Master</p>
                    <p className="text-xs text-muted-foreground">Scored 90+ on 5 quizzes</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <div className="w-10 h-10 rounded-full bg-chart-1/20 flex items-center justify-center">🔥</div>
                  <div>
                    <p className="font-medium text-sm">7 Day Streak</p>
                    <p className="text-xs text-muted-foreground">Studied for 7 days straight</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <div className="w-10 h-10 rounded-full bg-chart-2/20 flex items-center justify-center">📚</div>
                  <div>
                    <p className="font-medium text-sm">Note Taker</p>
                    <p className="text-xs text-muted-foreground">Generated 20+ notes</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
