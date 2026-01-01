import Image from "next/image";
import { BookingForm } from "@/features/booking";

export const metadata = {
  title: "Reserve a Table | Little Lemon",
  description:
    "Book your table at Little Lemon restaurant in Chicago. Authentic Mediterranean cuisine for all your events.",
};

export default function BookingPage() {
  return (
    <div className="bg-muted">
      <section className="relative bg-lemon-green py-16 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-display-large mb-4 text-lemon-yellow">
              Reservations
            </h1>
            <p className="text-lg text-white/80">
              Book your table in just a few clicks and enjoy an unforgettable
              Mediterranean culinary experience.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <BookingForm />
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/images/restaurant.jpg"
                  alt="Little Lemon restaurant dining room"
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-background p-6">
                <h3 className="mb-4 font-display text-xl font-semibold text-lemon-green">
                  Practical Information
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-lemon-yellow">📍</span>
                    <span>123 Michigan Avenue, Chicago, IL 60601</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lemon-yellow">📞</span>
                    <span>(312) 555-0123</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lemon-yellow">🕐</span>
                    <div>
                      <p>Mon - Fri: 11:00 AM - 10:00 PM</p>
                      <p>Sat - Sun: 10:00 AM - 11:00 PM</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lemon-yellow">👥</span>
                    <span>
                      For groups of more than 20 people, please contact us
                      directly.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
