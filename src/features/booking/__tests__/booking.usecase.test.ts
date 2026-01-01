import { getAvailableSlotsUseCase } from "../application/getAvailableSlots.usecase";
import { createBookingUseCase } from "../application/createBooking.usecase";
import type { BookingRepository, Booking, BookingFormData } from "../domain/booking.entity";

const mockSlots = ["17:00", "17:30", "18:00", "18:30", "19:00"];

const mockBooking: Booking = {
  id: "booking-1",
  name: "Jean Dupont",
  email: "jean@example.com",
  phone: "+33612345678",
  date: "2024-12-25",
  time: "19:00",
  guests: 4,
  eventType: "dinner",
  createdAt: new Date().toISOString(),
};

const mockRepository: BookingRepository = {
  getAvailableSlots: jest.fn().mockResolvedValue(mockSlots),
  createBooking: jest.fn().mockResolvedValue(mockBooking),
};

describe("getAvailableSlotsUseCase", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("devrait retourner les créneaux disponibles pour une date future", async () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);

    const result = await getAvailableSlotsUseCase(mockRepository, futureDate);

    expect(result).toEqual(mockSlots);
    expect(mockRepository.getAvailableSlots).toHaveBeenCalledWith(futureDate);
  });

  it("devrait rejeter si la date est dans le passé", async () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);

    await expect(
      getAvailableSlotsUseCase(mockRepository, pastDate)
    ).rejects.toThrow("La date ne peut pas être dans le passé");
    expect(mockRepository.getAvailableSlots).not.toHaveBeenCalled();
  });
});

describe("createBookingUseCase", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const validBookingData: BookingFormData = {
    name: "Jean Dupont",
    email: "jean@example.com",
    phone: "+33612345678",
    date: new Date("2024-12-25"),
    time: "19:00",
    guests: 4,
    eventType: "dinner",
  };

  it("devrait créer une réservation avec des données valides", async () => {
    const result = await createBookingUseCase(mockRepository, validBookingData);

    expect(result).toEqual(mockBooking);
    expect(mockRepository.createBooking).toHaveBeenCalledWith(validBookingData);
  });

  it("devrait rejeter si le nom est vide", async () => {
    const invalidData = { ...validBookingData, name: "" };

    await expect(createBookingUseCase(mockRepository, invalidData)).rejects.toThrow(
      "Tous les champs obligatoires doivent être remplis"
    );
  });

  it("devrait rejeter si l'email est invalide", async () => {
    const invalidData = { ...validBookingData, email: "invalid-email" };

    await expect(createBookingUseCase(mockRepository, invalidData)).rejects.toThrow(
      "Format d'email invalide"
    );
  });

  it("devrait rejeter si le téléphone est invalide", async () => {
    const invalidData = { ...validBookingData, phone: "123" };

    await expect(createBookingUseCase(mockRepository, invalidData)).rejects.toThrow(
      "Format de téléphone invalide"
    );
  });

  it("devrait rejeter si le nombre de personnes est hors limites", async () => {
    const invalidData = { ...validBookingData, guests: 25 };

    await expect(createBookingUseCase(mockRepository, invalidData)).rejects.toThrow(
      "Le nombre de personnes doit être entre 1 et 20"
    );
  });

  it("devrait rejeter si le nombre de personnes est zéro", async () => {
    const invalidData = { ...validBookingData, guests: 0 };

    await expect(createBookingUseCase(mockRepository, invalidData)).rejects.toThrow(
      "Le nombre de personnes doit être entre 1 et 20"
    );
  });
});

