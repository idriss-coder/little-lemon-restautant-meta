"use client";

import { useState, useCallback } from "react";
import type { Booking, BookingFormData } from "../../domain/booking.entity";
import { bookingApiAdapter } from "../../infrastructure/bookingApi.adapter";
import { getAvailableSlotsUseCase } from "../../application/getAvailableSlots.usecase";
import { createBookingUseCase } from "../../application/createBooking.usecase";

interface UseBookingReturn {
  availableSlots: string[];
  isLoadingSlots: boolean;
  booking: Booking | null;
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
  fetchSlots: (date: Date) => Promise<void>;
  submitBooking: (data: BookingFormData) => Promise<void>;
  reset: () => void;
}

export function useBooking(): UseBookingReturn {
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const fetchSlots = useCallback(async (date: Date) => {
    setIsLoadingSlots(true);
    setError(null);

    try {
      const slots = await getAvailableSlotsUseCase(bookingApiAdapter, date);
      setAvailableSlots(slots);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur lors du chargement";
      setError(message);
      setAvailableSlots([]);
    } finally {
      setIsLoadingSlots(false);
    }
  }, []);

  const submitBooking = useCallback(async (data: BookingFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const result = await createBookingUseCase(bookingApiAdapter, data);
      setBooking(result);
      setSuccess(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur lors de la réservation";
      setError(message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const reset = useCallback(() => {
    setBooking(null);
    setSuccess(false);
    setError(null);
    setAvailableSlots([]);
  }, []);

  return {
    availableSlots,
    isLoadingSlots,
    booking,
    isSubmitting,
    error,
    success,
    fetchSlots,
    submitBooking,
    reset,
  };
}

