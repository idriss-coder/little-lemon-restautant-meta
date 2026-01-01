import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mockSpecials } from "../domain/special.entity";
import { SpecialCard } from "./SpecialCard";

export function SpecialsSection() {
  const weeklySpecials = mockSpecials.filter((s) => s.isWeeklySpecial);

  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-display-small text-lemon-dark">
              Weekly Specials
            </span>
            <h2 className="text-display-medium text-lemon-green">
              Our Signature Dishes
            </h2>
          </div>
          <Link href="/menu">
            <Button className="bg-lemon-yellow text-lemon-dark hover:bg-lemon-yellow/90">
              View Full Menu
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {weeklySpecials.map((special) => (
            <SpecialCard key={special.id} special={special} />
          ))}
        </div>
      </div>
    </section>
  );
}

