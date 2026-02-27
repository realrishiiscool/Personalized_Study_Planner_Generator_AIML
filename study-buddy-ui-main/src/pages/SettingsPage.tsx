import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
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
              <Input defaultValue="Alex Johnson" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="alex@university.edu" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Daily Study Goal (hours)</Label>
            <Input type="number" defaultValue={5} min={1} max={12} />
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

      <Button className="w-full sm:w-auto">Save Changes</Button>
    </div>
  );
}
