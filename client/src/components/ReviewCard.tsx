import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ReviewCardProps {
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ReviewCard({ userName, rating, comment, createdAt }: ReviewCardProps) {
  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase();
  const date = new Date(createdAt).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="font-semibold" data-testid="text-reviewer-name">{userName}</p>
                <p className="text-sm text-muted-foreground" data-testid="text-review-date">{date}</p>
              </div>
              <div className="flex items-center gap-1" data-testid="stars-rating">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < rating ? "fill-primary text-primary" : "text-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed" data-testid="text-review-comment">
          {comment}
        </p>
      </CardContent>
    </Card>
  );
}
