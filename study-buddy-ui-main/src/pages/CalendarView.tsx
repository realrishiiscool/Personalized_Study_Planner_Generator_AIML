import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { format } from "date-fns";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";

export default function CalendarView() {
  const [date, setDate] = useState<Date>(new Date(2026, 1, 27));
  const dateKey = date ? format(date, "yyyy-MM-dd") : "";

  const { data: events, isLoading, error } = useQuery({ 
    queryKey: ['calendar', dateKey], 
    queryFn: () => api.getCalendarByDate(dateKey),
    enabled: !!dateKey,
   });

  // We don't have event dates ahead of time, so we can't highlight them anymore.
  // This could be a future improvement.

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Calendar</h1>
        <p className="text-sm text-muted-foreground mt-1">Your study schedule at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardContent className="p-4 flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => d && setDate(d)}
              className="pointer-events-auto"
            />
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="font-heading text-lg font-semibold">
            {date ? format(date, "EEEE, MMM d") : "Select a date"}
          </h2>
          {isLoading && <LoadingSpinner />}
          {error && <ErrorDisplay message="Failed to load schedule." />}
          {events && events.length === 0 && (
            <Card className="glass-card">
              <CardContent className="p-6 text-center text-sm text-muted-foreground">
                No study sessions scheduled for this day
              </CardContent>
            </Card>
          )}
          {events && events.map(task => (
              <Card key={task.id} className="glass-card">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="h-10 w-1 rounded-full shrink-0" style={{ backgroundColor: task.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{task.subject}</p>
                    <p className="text-xs text-muted-foreground">{task.topic_name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{format(new Date(`1970-01-01T${task.start_time}`), 'p')} • {task.hours}h</span>
                    </div>
                  </div>
                  {task.status === 'completed' ? (
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground/40 shrink-0" />
                  )}
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
}