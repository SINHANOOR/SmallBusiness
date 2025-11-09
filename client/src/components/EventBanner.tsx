import { Card } from "@/components/ui/card";
import { Megaphone } from "lucide-react";

interface Event {
  id: number;
  title: string;
  content: string;
  date: string;
}

interface EventBannerProps {
  events: Event[];
}

export default function EventBanner({ events }: EventBannerProps) {
  if (events.length === 0) return null;

  return (
    <section className="py-4 bg-muted">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 overflow-x-auto">
          <Megaphone className="h-5 w-5 text-primary flex-shrink-0" />
          {events.map((event, index) => (
            <div key={event.id} className="flex items-center gap-4">
              <div className="text-sm whitespace-nowrap" data-testid={`text-event-${index}`}>
                <span className="font-semibold">{event.title}:</span>{" "}
                <span className="text-muted-foreground">{event.content}</span>
              </div>
              {index < events.length - 1 && (
                <div className="h-4 w-px bg-border flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
