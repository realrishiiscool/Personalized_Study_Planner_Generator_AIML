import { todaysTasks, upcomingExams, weeklyStudyHours } from "@/data/dummy-data";
import { Clock, BookOpen, AlertTriangle, CheckCircle2, Circle, Sparkles, CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { useState } from "react";

const burnoutLevel = "Medium" as "Low" | "Medium" | "High";
const dailyStudyTarget = 5;
const dailyStudyDone = 3.5;

export default function Dashboard() {
  const [tasks, setTasks] = useState(todaysTasks);
  const [showReschedule, setShowReschedule] = useState(true);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const burnoutColors = { Low: "text-success", Medium: "text-warning", High: "text-destructive" };
  const burnoutBg = { Low: "bg-success/10", Medium: "bg-warning/10", High: "bg-destructive/10" };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Good morning, Alex! 👋</h1>
        <p className="text-sm text-muted-foreground mt-1">You have {tasks.filter(t => !t.completed).length} topics to study today</p>
      </div>

      {showReschedule && (
        <Card className="glass-card border-primary/20 bg-primary/5">
          <CardContent className="flex items-center gap-3 p-4">
            <Sparkles className="h-5 w-5 text-primary shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium">AI Reschedule Suggestion</p>
              <p className="text-xs text-muted-foreground">You missed "Calculus II" yesterday. It's been added to tomorrow's plan.</p>
            </div>
            <button onClick={() => setShowReschedule(false)} className="text-xs text-muted-foreground hover:text-foreground">Dismiss</button>
          </CardContent>
        </Card>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Today's Study</span>
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 font-heading text-2xl font-bold">{dailyStudyDone}h <span className="text-sm font-normal text-muted-foreground">/ {dailyStudyTarget}h</span></p>
            <Progress value={(dailyStudyDone / dailyStudyTarget) * 100} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Topics Done</span>
              <BookOpen className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-2 font-heading text-2xl font-bold">{tasks.filter(t => t.completed).length} <span className="text-sm font-normal text-muted-foreground">/ {tasks.length}</span></p>
            <Progress value={(tasks.filter(t => t.completed).length / tasks.length) * 100} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Burnout Risk</span>
              <AlertTriangle className={`h-4 w-4 ${burnoutColors[burnoutLevel]}`} />
            </div>
            <p className={`mt-2 font-heading text-2xl font-bold ${burnoutColors[burnoutLevel]}`}>{burnoutLevel}</p>
            <div className={`mt-2 rounded-full px-2 py-0.5 text-[10px] font-medium w-fit ${burnoutBg[burnoutLevel]} ${burnoutColors[burnoutLevel]}`}>
              Take a break after next session
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Next Exam</span>
              <CalendarClock className="h-4 w-4 text-warning" />
            </div>
            <p className="mt-2 font-heading text-2xl font-bold">{upcomingExams[0].daysLeft} <span className="text-sm font-normal text-muted-foreground">days</span></p>
            <p className="mt-1 text-xs text-muted-foreground">{upcomingExams[0].subject} — {upcomingExams[0].date}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Plan */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-heading text-lg font-semibold">Today's Study Plan</h2>
          <div className="space-y-3">
            {tasks.map(task => (
              <Card key={task.id} className={`glass-card transition-all cursor-pointer hover:shadow-md ${task.completed ? "opacity-60" : ""}`} onClick={() => toggleTask(task.id)}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="h-10 w-1 rounded-full shrink-0" style={{ backgroundColor: task.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{task.subjectName}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground truncate">{task.topic}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">{task.timeSlot}</span>
                      <span className="text-xs text-muted-foreground">{task.duration}</span>
                    </div>
                  </div>
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground/40 shrink-0" />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <div>
            <h2 className="font-heading text-lg font-semibold mb-3">Upcoming Exams</h2>
            <div className="space-y-2">
              {upcomingExams.map(exam => (
                <Card key={exam.id} className="glass-card">
                  <CardContent className="flex items-center gap-3 p-3">
                    <div className="h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0" style={{ backgroundColor: exam.color }}>
                      {exam.daysLeft}d
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{exam.subject}</p>
                      <p className="text-xs text-muted-foreground">{exam.date}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold mb-3">Weekly Hours</h2>
            <Card className="glass-card">
              <CardContent className="p-4">
                <ResponsiveContainer width="100%" height={140}>
                  <BarChart data={weeklyStudyHours}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ borderRadius: "0.5rem", fontSize: "12px", border: "1px solid hsl(220 13% 90%)" }}
                      formatter={(val: number) => [`${val}h`, "Study"]}
                    />
                    <Bar dataKey="hours" fill="hsl(221 83% 53%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
