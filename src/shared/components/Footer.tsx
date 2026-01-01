import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/booking", label: "Reservations" },
];

const socialLinks = [
  { href: "#", label: "Facebook", icon: "facebook" },
  { href: "#", label: "Instagram", icon: "instagram" },
  { href: "#", label: "Twitter", icon: "twitter" },
];

export function Footer() {
  return (
    <footer className="bg-lemon-green text-white">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Image
              src="/images/Logo.svg"
              alt="Little Lemon"
              width={150}
              height={40}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="text-sm text-white/80">
              A charming neighborhood restaurant serving traditional
              Mediterranean cuisine with a modern twist.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/80 transition-colors hover:text-lemon-yellow"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold">Contact</h3>
            <div className="flex flex-col gap-3 text-sm text-white/80">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lemon-yellow" />
                <span>123 Michigan Avenue, Chicago, IL 60601</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-lemon-yellow" />
                <span>(312) 555-0123</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-lemon-yellow" />
                <span>info@littlelemon.com</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold">Hours</h3>
            <div className="flex flex-col gap-2 text-sm text-white/80">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lemon-yellow" />
                <div>
                  <p>Mon - Fri: 11:00 AM - 10:00 PM</p>
                  <p>Sat - Sun: 10:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-white/80 transition-colors hover:text-lemon-yellow"
                  aria-label={social.label}
                >
                  <span className="sr-only">{social.label}</span>
                  <div className="h-5 w-5 rounded bg-white/20" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

