import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About | Little Lemon",
  description:
    "Discover the story of Little Lemon, a family restaurant founded by Mario and Adrian, serving authentic Mediterranean cuisine in Chicago.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative bg-lemon-green py-16 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display-large mb-4 text-lemon-yellow">
              Our Story
            </h1>
            <p className="text-lg text-white/80">
              A passion for Mediterranean cuisine passed down through
              generations.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-display-medium mb-6 text-lemon-green">
              Little Lemon
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Little Lemon was born in 2010 from the passion of two brothers,
                Mario and Adrian, for Mediterranean cuisine. From an Italian
                family settled in Chicago for three generations, they grew up
                surrounded by the authentic aromas and flavors of the
                Mediterranean.
              </p>
              <p>
                Their grandmother, Maria, ran a small trattoria in southern
                Italy and passed on her secret recipes and love of generous
                cooking. It is in her memory that they named the restaurant
                &quot;Little Lemon,&quot; a nod to the lemon trees that adorned
                her garden.
              </p>
              <p>
                Today, Little Lemon has become a local institution, recognized
                for its generous cuisine, warm atmosphere and commitment to
                quality. Each dish is prepared with fresh, local ingredients, in
                keeping with family traditions.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/Mario and Adrian A.jpg"
                alt="Mario and Adrian, founders of Little Lemon"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden aspect-square w-1/2 overflow-hidden rounded-2xl border-4 border-background shadow-xl md:block">
              <Image
                src="/images/Mario and Adrian b.jpg"
                alt="Mario and Adrian in the kitchen"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-12 text-center font-display text-3xl font-semibold text-lemon-green">
            Our Values
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-background p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lemon-yellow/20 text-3xl">
                🥬
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-lemon-green">
                Freshness
              </h3>
              <p className="text-sm text-muted-foreground">
                We daily select the best ingredients from local producers to
                guarantee the freshness of each dish.
              </p>
            </div>
            <div className="rounded-2xl bg-background p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lemon-yellow/20 text-3xl">
                👨‍👩‍👧‍👦
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-lemon-green">
                Family
              </h3>
              <p className="text-sm text-muted-foreground">
                At Little Lemon, every guest is welcomed like a member of the
                family. Hospitality is at the heart of our identity.
              </p>
            </div>
            <div className="rounded-2xl bg-background p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lemon-yellow/20 text-3xl">
                📜
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-lemon-green">
                Tradition
              </h3>
              <p className="text-sm text-muted-foreground">
                Our recipes are inherited from past generations, preserving the
                authenticity of Mediterranean flavors while adding a modern
                twist.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/restaurant chef B.jpg"
                alt="Our chef in action"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-display-medium mb-6 text-lemon-green">
              Our Team
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Our team is made up of food enthusiasts trained in traditional
                Mediterranean techniques. Under the direction of our executive
                chef, each member contributes to creating a memorable culinary
                experience.
              </p>
              <p>
                From front-of-house service to the kitchen, our philosophy
                remains the same: excellence, authenticity and conviviality. We
                believe good food should be shared, which is why we put our
                heart into every dish.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lemon-green py-12">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h2 className="mb-4 font-display text-2xl font-semibold text-white">
            Come Visit Us
          </h2>
          <p className="mb-6 text-white/80">
            Reserve your table and discover the unique atmosphere of Little
            Lemon for yourself.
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
