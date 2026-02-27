import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";
import { useEffect } from "react";

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const { data: settings, isLoading, error } = useQuery({ queryKey: ['settings'], queryFn: api.getSettings });
  
  const { control, handleSubmit, reset } = useForm({
    defaultValues: settings || { name: "", email: "", daily_goal_hours: 0 },
  });

  useEffect(() => {
    if (settings) {
      reset(settings);
    }
  }, [settings, reset]);

  const updateSettingsMutation = useMutation({
    mutationFn: api.updateSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  const onSubmit = (data) => {
    updateSettingsMutation.mutate({ ...data, hours: Number(data.daily_goal_hours) });
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorDisplay message="Failed to load settings." />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Customize your study experience</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Daily Study Goal (hours)</Label>
            <Controller
              name="daily_goal_hours"
              control={control}
              render={({ field }) => <Input type="number" {...field} min={1} max={12} />}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            ["Study reminders", true],
            ["Burnout warnings", true],
            ["Exam countdown alerts", false],
            ["AI reschedule suggestions", true],
          ].map(([label, checked]) => (
            <div key={label as string} className="flex items-center justify-between">
              <span className="text-sm">{label as string}</span>
              <Switch defaultChecked={checked as boolean} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Button type="submit" className="w-full sm:w-auto" disabled={updateSettingsMutation.isPending}>
        {updateSettingsMutation.isPending ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}