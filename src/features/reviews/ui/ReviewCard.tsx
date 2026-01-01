import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Review } from "../domain/review.entity";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-4 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < review.rating
                  ? "fill-lemon-yellow text-lemon-yellow"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
        </div>
        <blockquote className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          &ldquo;{review.comment}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lemon-green text-sm font-semibold text-white">
            {review.author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {review.author}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(review.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
              })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

