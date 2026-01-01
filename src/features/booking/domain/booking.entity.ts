export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  eventType: EventType;
  comments?: string;
  createdAt: string;
}

export type EventType = "dinner" | "birthday" | "business" | "other";

export const EVENT_TYPES: { value: EventType; label: string }[] = [
  { value: "dinner", label: "Dinner" },
  { value: "birthday", label: "Birthday" },
  { value: "business", label: "Business Meeting" },
  { value: "other", label: "Other" },
];

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  guests: number;
  eventType: EventType;
  comments?: string;
}

export interface BookingRepository {
  getAvailableSlots(date: Date): Promise<string[]>;
  createBooking(data: BookingFormData): Promise<Booking>;
}

