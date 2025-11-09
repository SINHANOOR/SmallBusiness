import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Edit, Plus } from "lucide-react";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

interface Event {
  id: number;
  title: string;
  content: string;
  date: string;
}

interface EventManagementProps {
  events: Event[];
  onAddEvent?: (event: Omit<Event, "id">) => void;
  onDeleteEvent?: (id: number) => void;
}

export default function EventManagement({ events, onAddEvent, onDeleteEvent }: EventManagementProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && content && date) {
      onAddEvent?.({ title, content, date });
      setTitle("");
      setContent("");
      setDate("");
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
          <CardTitle>Manage Events & Announcements</CardTitle>
          <Button onClick={() => setIsAdding(!isAdding)} data-testid="button-add-event">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </CardHeader>
        <CardContent>
          {isAdding && (
            <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-muted rounded-md mb-6">
              <div className="space-y-2">
                <Label htmlFor="event-title">Event Title</Label>
                <Input
                  id="event-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., New Arrival, Sale"
                  required
                  data-testid="input-event-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-content">Content</Label>
                <Textarea
                  id="event-content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Event description"
                  required
                  data-testid="textarea-event-content"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-date">Date</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  data-testid="input-event-date"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" data-testid="button-submit-event">Save Event</Button>
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} data-testid="button-cancel-event">
                  Cancel
                </Button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {events.map((event, index) => (
              <div key={event.id}>
                {index > 0 && <Separator className="mb-4" />}
                <div className="flex items-start justify-between gap-4" data-testid={`event-${event.id}`}>
                  <div className="flex-1">
                    <h3 className="font-semibold">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{event.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" data-testid={`button-edit-event-${event.id}`}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteEvent?.(event.id)}
                      data-testid={`button-delete-event-${event.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
