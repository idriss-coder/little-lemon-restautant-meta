import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Special } from "../domain/special.entity";

interface SpecialCardProps {
  special: Special;
}

export function SpecialCard({ special }: SpecialCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg pt-0">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={special.image}
          alt={special.name}
          width={700}
          height={700}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {special.isWeeklySpecial && (
          <span className="absolute left-3 top-3 rounded-full bg-lemon-yellow px-3 py-1 text-xs font-semibold text-lemon-dark">
            Weekly Special
          </span>
        )}
      </div>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-card-title text-foreground">{special.name}</h3>
          <div className="flex items-center gap-2">
            {special.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${special.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-highlight font-semibold text-lemon-yellow">
              ${special.price.toFixed(2)}
            </span>
          </div>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {special.description}
        </p>
        <Link href="/menu">
          <Button
            variant="outline"
            size="sm"
            className="w-full border-lemon-green text-lemon-green hover:bg-lemon-green hover:text-white"
          >
            Order Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

