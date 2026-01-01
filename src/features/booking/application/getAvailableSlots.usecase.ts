import type { BookingRepository } from "../domain/booking.entity";

export async function getAvailableSlotsUseCase(
  repository: BookingRepository,
  date: Date
): Promise<string[]> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date < today) {
    throw new Error("La date ne peut pas être dans le passé");
  }

  return repository.getAvailableSlots(date);
}

