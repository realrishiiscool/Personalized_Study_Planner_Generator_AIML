import { useState } from "react";
import { subjects as initialSubjects, Subject, Topic } from "@/data/dummy-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Plus, Star, X, BookOpen } from "lucide-react";

export default function Subjects() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", difficulty: 3, examDate: "", topics: "" });

  const addSubject = () => {
    if (!form.name || !form.examDate) return;
    const colors = ["hsl(221 83% 53%)", "hsl(150 60% 48%)", "hsl(270 60% 58%)", "hsl(38 92% 50%)", "hsl(350 70% 55%)"];
    const newSubject: Subject = {
      id: Date.now().toString(),
      name: form.name,
      difficulty: form.difficulty,
      examDate: form.examDate,
      color: colors[subjects.length % colors.length],
      topics: form.topics.split(",").filter(t => t.trim()).map((t, i) => ({
        id: `new-${i}`,
        name: t.trim(),
        completed: false,
      })),
    };
    setSubjects([...subjects, newSubject]);
    setForm({ name: "", difficulty: 3, examDate: "", topics: "" });
    setShowForm(false);
  };

  const toggleTopic = (subjectId: string, topicId: string) => {
    setSubjects(subjects.map(s => s.id === subjectId ? {
      ...s,
      topics: s.topics.map(t => t.id === topicId ? { ...t, completed: !t.completed } : t)
    } : s));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Subjects</h1>
          <p className="text-sm text-muted-foreground mt-1">{subjects.length} subjects tracked</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Add Subject"}
        </Button>
      </div>

      {showForm && (
        <Card className="glass-card border-primary/20">
          <CardContent className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Subject Name</Label>
                <Input placeholder="e.g. Biology" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Exam Date</Label>
                <Input type="date" value={form.examDate} onChange={e => setForm({ ...form, examDate: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Difficulty (1–5)</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(d => (
                  <button key={d} onClick={() => setForm({ ...form, difficulty: d })} className="p-1">
                    <Star className={`h-5 w-5 transition-colors ${d <= form.difficulty ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Topics (comma-separated)</Label>
              <Input placeholder="e.g. Cell Biology, Genetics, Evolution" value={form.topics} onChange={e => setForm({ ...form, topics: e.target.value })} />
            </div>
            <Button onClick={addSubject} className="w-full sm:w-auto">Add Subject</Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map(subject => {
          const done = subject.topics.filter(t => t.completed).length;
          const pct = Math.round((done / subject.topics.length) * 100);
          return (
            <Card key={subject.id} className="glass-card hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: subject.color + "20" }}>
                      <BookOpen className="h-5 w-5" style={{ color: subject.color }} />
                    </div>
                    <div>
                      <CardTitle className="text-base">{subject.name}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">Exam: {new Date(subject.examDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(d => (
                      <Star key={d} className={`h-3 w-3 ${d <= subject.difficulty ? "fill-warning text-warning" : "text-muted-foreground/20"}`} />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="flex items-center gap-2">
                  <Progress value={pct} className="h-1.5 flex-1" />
                  <span className="text-xs font-medium text-muted-foreground">{pct}%</span>
                </div>
                <div className="space-y-1.5">
                  {subject.topics.map(topic => (
                    <button
                      key={topic.id}
                      onClick={() => toggleTopic(subject.id, topic.id)}
                      className={`flex items-center gap-2 w-full text-left text-sm px-2 py-1.5 rounded-md transition-colors hover:bg-muted ${topic.completed ? "line-through text-muted-foreground" : ""}`}
                    >
                      <div className={`h-3.5 w-3.5 rounded border shrink-0 flex items-center justify-center ${topic.completed ? "bg-success border-success" : "border-muted-foreground/30"}`}>
                        {topic.completed && <span className="text-[8px] text-success-foreground">✓</span>}
                      </div>
                      {topic.name}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
