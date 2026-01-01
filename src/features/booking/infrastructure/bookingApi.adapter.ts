import type {
  BookingRepository,
  Booking,
  BookingFormData,
} from "../domain/booking.entity";

function seededRandom(seed: number): () => number {
  return function () {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export class BookingApiAdapter implements BookingRepository {
  async getAvailableSlots(date: Date): Promise<string[]> {
    await this.simulateNetworkDelay();

    const result: string[] = [];
    const random = seededRandom(date.getDate());

    for (let hour = 17; hour <= 23; hour++) {
      if (random() > 0.3) {
        result.push(`${hour.toString().padStart(2, "0")}:00`);
      }
      if (random() > 0.4) {
        result.push(`${hour.toString().padStart(2, "0")}:30`);
      }
    }

    return result.sort();
  }

  async createBooking(data: BookingFormData): Promise<Booking> {
    await this.simulateNetworkDelay();

    const booking: Booking = {
      id: `booking-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      date: data.date.toISOString().split("T")[0],
      time: data.time,
      guests: data.guests,
      eventType: data.eventType,
      comments: data.comments,
      createdAt: new Date().toISOString(),
    };

    return booking;
  }

  private simulateNetworkDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }
}

export const bookingApiAdapter = new BookingApiAdapter();

