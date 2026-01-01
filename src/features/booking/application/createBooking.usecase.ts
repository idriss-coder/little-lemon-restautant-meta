import type { BookingRepository, Booking, BookingFormData } from "../domain/booking.entity";

export async function createBookingUseCase(
  repository: BookingRepository,
  data: BookingFormData
): Promise<Booking> {
  if (!data.name || !data.email || !data.phone) {
    throw new Error("Tous les champs obligatoires doivent être remplis");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error("Format d'email invalide");
  }

  const phoneRegex = /^[\d\s\-+()]{10,}$/;
  if (!phoneRegex.test(data.phone)) {
    throw new Error("Format de téléphone invalide");
  }

  if (data.guests < 1 || data.guests > 20) {
    throw new Error("Le nombre de personnes doit être entre 1 et 20");
  }

  return repository.createBooking(data);
}

