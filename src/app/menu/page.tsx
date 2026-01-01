import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuSection } from "@/features/menu";

export const metadata = {
  title: "Menu | Little Lemon",
  description:
    "Discover our Mediterranean cuisine menu: fresh starters, flavorful main courses and delicious desserts. Authentic flavors in the heart of Chicago.",
};

export default function MenuPage() {
  return (
    <div>
      <section className="relative bg-lemon-green py-16 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display-large mb-4 text-lemon-yellow">
              Our Menu
            </h1>
            <p className="text-lg text-white/80">
              A selection of Mediterranean dishes prepared with fresh, seasonal
              ingredients. Each recipe tells a story of family traditions.
            </p>
          </div>
        </div>
      </section>

      <MenuSection />

      <section className="bg-lemon-green py-12">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h2 className="mb-4 font-display text-2xl font-semibold text-white">
            Ready to Taste Our Dishes?
          </h2>
          <p className="mb-6 text-white/80">
            Reserve your table and let us take you on a journey to the
            Mediterranean.
          </p>
          <Link href="/booking">
            <Button
              size="lg"
              className="bg-lemon-yellow text-lemon-dark hover:bg-lemon-yellow/90"
            >
              Reserve a Table
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
