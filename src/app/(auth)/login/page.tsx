import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/features/auth";

export default function LoginPage() {
  return (
    <div className="container mx-auto flex   min-h-[calc(100vh-12rem)] items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2">    
      <div className="flex flex-col items-center">
          <Link href="/" className="mb-8">
            <Image
              src="/images/Logo.svg"
              alt="Little Lemon"
              width={200}
              height={50}
              priority
            />
          </Link>
          <LoginForm />
        </div>
        <div className="hidden lg:block">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src="/images/restaurant.jpg"
              alt="Little Lemon restaurant interior"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lemon-green/80 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h2 className="text-display-medium mb-2">
                Welcome to Little Lemon
              </h2>
              <p className="text-white/80">
                Sign in to enjoy exclusive features and manage your
                reservations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
