import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SpecialsSection } from "@/features/specials";
import { ReviewsSection } from "@/features/reviews";


export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecialsSection />
      <ReviewsSection />
      <AboutSection />
      <CTASection />
    </>
  );
}


function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-lemon-green">
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="text-white">
            <h1 className="text-display-large mb-2 text-lemon-yellow">
              Little Lemon
            </h1>
            <p className="text-display-medium mb-6">Chicago</p>
            <p className="text-lead mb-8 max-w-md text-white/90">
              We are a family-owned restaurant serving traditional Mediterranean
              cuisine with a modern twist. Every dish is prepared with passion
              by our chefs Mario and Adrian.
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
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:ml-auto">
            <Image
              src="/images/restauranfood.jpg"
              alt="Little Lemon signature dish"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-display-small text-lemon-dark">
              Our Story
            </span>
            <h2 className="text-display-medium mb-6 text-lemon-green">
              Little Lemon
            </h2>
            <p className="mb-4 text-muted-foreground">
              Little Lemon was born from the passion of two brothers, Mario and
              Adrian, for Mediterranean cuisine. From an Italian family settled
              in Chicago, they grew up with the authentic flavors of the
              Mediterranean.
            </p>
            <p className="mb-6 text-muted-foreground">
              In 2010, they opened this small neighborhood restaurant with the
              ambition to share family recipes passed down through generations.
              Today, Little Lemon has become a local institution, recognized for
              its generous cuisine and warm atmosphere.
            </p>
            <Link href="/about">
              <Button
                variant="outline"
                className="border-lemon-green text-lemon-green hover:bg-lemon-green hover:text-white"
              >
                Learn More
              </Button>
            </Link>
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
            <div className="absolute -bottom-6 -left-6 hidden aspect-square w-1/2 overflow-hidden rounded-2xl border-4 border-background shadow-xl md:block">
              <Image
                src="/images/restaurant chef B.jpg"
                alt="Little Lemon chef in the kitchen"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-lemon-green py-16 md:py-20">
      <div className="container mx-auto px-4 text-center md:px-6">
        <h2 className="text-display-medium mb-4 text-white">
          Ready to Discover Our Flavors?
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
          Book your table now and let yourself be transported by the aromas of
          the Mediterranean. We welcome you every day for lunch and dinner.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/booking">
            <Button
              size="lg"
              className="bg-lemon-yellow text-lemon-dark hover:bg-lemon-yellow/90"
            >
              Reserve a Table
            </Button>
          </Link>
          <Link href="/menu">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-primary hover:bg-white hover:text-lemon-green"
            >
              View Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

