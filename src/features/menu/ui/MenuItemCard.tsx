import Image from "next/image";
import { Leaf, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { MenuItem } from "../domain/menuItem.entity";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg pt-0">
      {item.image && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <CardContent className={`p-4 ${!item.image ? "pt-6" : ""}`}>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-card-title text-foreground">{item.name}</h3>
            {item.isVegetarian && (
              <span title="Vegetarian">
                <Leaf className="h-4 w-4 text-green-500" />
              </span>
            )}
            {item.isSpicy && (
              <span title="Spicy">
                <Flame className="h-4 w-4 text-orange-500" />
              </span>
            )}
          </div>
          <span className="whitespace-nowrap font-semibold text-lemon-yellow">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        {item.allergens && item.allergens.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.allergens.map((allergen) => (
              <span
                key={allergen}
                className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {allergen}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

