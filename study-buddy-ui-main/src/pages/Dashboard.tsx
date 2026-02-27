import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Clock, BookOpen, AlertTriangle, CheckCircle2, Circle, Sparkles, CalendarClock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";
import { differenceInDays, format } from "date-fns";

const weeklyStudyHours = [
  { day: "Mon", hours: 4 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 6 },
  { day: "Fri", hours: 4.5 },
  { day: "Sat", hours: 2 },
  { day: "Sun", hours: 3 },
];

export default function Dashboard() {
  const { data: dashboardData, isLoading: isLoadingDashboard, error: dashboardError } =
    useQuery({ queryKey: ["dashboard"], queryFn: api.getDashboard });

  const { data: todayPlanData, isLoading: isLoadingTodayPlan, error: todayPlanError } =
    useQuery({ queryKey: ["todayPlan"], queryFn: api.getTodayPlan });

  if (isLoadingDashboard || isLoadingTodayPlan) return <LoadingSpinner />;
  if (dashboardError || todayPlanError) return <ErrorDisplay message="Failed to load dashboard data." />;
  if (!todayPlanData || !dashboardData) return <ErrorDisplay message="No data found." />;

  const { today_hours, burnout, next_exam, recommendation } = dashboardData;

  const dailyStudyDone = today_hours?.total || 0;
  const dailyStudyTarget = 5;

  const completedTasks = todayPlanData.filter((t: any) => t.status === "completed").length;
  const totalTasks = todayPlanData.length || 1;

  const burnoutLevel = burnout?.risk_level || "LOW";

  const burnoutColors: any = {
    LOW: "text-success",
    MEDIUM: "text-warning",
    HIGH: "text-destructive",
  };

  const burnoutBg: any = {
    LOW: "bg-success/10",
    MEDIUM: "bg-warning/10",
    HIGH: "bg-destructive/10",
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Good morning, Alex! 👋</h1>
        <p className="text-sm text-muted-foreground mt-1">
          You have {totalTasks - completedTasks} topics to study today
        </p>
      </div>

      {recommendation && (
        <Card className="glass-card border-primary/20 bg-primary/5">
          <CardContent className="flex items-center gap-3 p-4">
            <Sparkles className="h-5 w-5 text-primary shrink-0" />
            <div>
              <p className="text-sm font-medium">AI Recommendation</p>
              <p className="text-xs text-muted-foreground">{recommendation.message}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <Card className="glass-card">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground">Today's Study</span>
            <p className="mt-2 font-heading text-2xl font-bold">
              {dailyStudyDone}h
            </p>
            <Progress value={(dailyStudyDone / dailyStudyTarget) * 100} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground">Topics Done</span>
            <p className="mt-2 font-heading text-2xl font-bold">
              {completedTasks} / {totalTasks}
            </p>
            <Progress value={(completedTasks / totalTasks) * 100} className="mt-2 h-1.5" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground">Burnout Risk</span>
            <p className={`mt-2 font-heading text-2xl font-bold ${burnoutColors[burnoutLevel]}`}>
              {burnoutLevel}
            </p>
            <div className={`mt-2 px-2 py-1 text-xs rounded ${burnoutBg[burnoutLevel]}`}>
              {burnout?.load_hours || 0} hours today
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <span className="text-xs text-muted-foreground">Next Exam</span>
            {next_exam ? (
              <>
                <p className="mt-2 font-heading text-2xl font-bold">
                  {differenceInDays(new Date(next_exam.exam_date), new Date())} days
                </p>
                <p className="text-xs text-muted-foreground">
                  {next_exam.name} — {format(new Date(next_exam.exam_date), "MMM d")}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground mt-2">No exams</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Today Plan */}
      <div>
        <h2 className="font-heading text-lg font-semibold">Today's Study Plan</h2>

        <div className="space-y-3 mt-3">
          {todayPlanData.map((task: any) => (
            <Card key={task.id} className={task.status === "completed" ? "opacity-60" : ""}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-10 w-1 rounded-full" style={{ backgroundColor: task.color }} />

                <div className="flex-1">
                  <p className="text-sm font-medium">{task.subject}</p>
                  <p className="text-xs text-muted-foreground">{task.topic_name}</p>

                  <div className="text-xs text-muted-foreground mt-1">
                    {task.start_time?.slice(0,5)} • {task.hours}h
                  </div>
                </div>

                {task.status === "completed" ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}