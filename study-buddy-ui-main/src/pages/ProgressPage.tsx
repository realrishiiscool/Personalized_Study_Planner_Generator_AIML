import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { TrendingUp } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";

export default function ProgressPage() {
  const { data: subjectProgress, isLoading, error } = useQuery({ queryKey: ['progress'], queryFn: api.getProgress });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load progress." />;

  const totalDone = subjectProgress.reduce((a, s) => a + s.completed, 0);
  const totalTopics = subjectProgress.reduce((a, s) => a + s.total, 0);
  const overallPct = totalTopics > 0 ? Math.round((totalDone / totalTopics) * 100) : 0;

  const pieData = [
    { name: "Completed", value: totalDone, color: "hsl(150 60% 48%)" },
    { name: "Remaining", value: totalTopics - totalDone, color: "hsl(220 14% 90%)" },
  ];
  
  const colors = ["hsl(221 83% 53%)", "hsl(150 60% 48%)", "hsl(270 60% 58%)", "hsl(38 92% 50%)", "hsl(350 70% 55%)"];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Progress</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your study completion</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" /> Overall Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value">
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "0.5rem", fontSize: "12px" }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center">
              <span className="font-heading text-3xl font-bold">{overallPct}%</span>
              <p className="text-xs text-muted-foreground mt-1">{totalDone} of {totalTopics} topics completed</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="font-heading text-lg font-semibold">By Subject</h2>
          {subjectProgress.map((s, i) => {
            const pct = s.total > 0 ? Math.round((s.completed / s.total) * 100) : 0;
            return(
            <Card key={s.name} className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[i % colors.length] }} />
                    <span className="text-sm font-medium">{s.name}</span>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{s.completed}/{s.total}</span>
                </div>
                <Progress value={pct} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1.5">{pct}% complete</p>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </div>
  );
}