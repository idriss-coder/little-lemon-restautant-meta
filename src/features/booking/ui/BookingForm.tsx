"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { format } from "date-fns";
import { enUS } from "date-fns/locale";
import { CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { EVENT_TYPES } from "../domain/booking.entity";
import type { EventType, BookingFormData } from "../domain/booking.entity";
import { useBooking } from "./hooks/useBooking";

const bookingSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^[\d\s\-+()]{10,}$/, "Invalid phone number")
    .required("Phone is required"),
  date: yup.date().required("Date is required"),
  time: yup.string().required("Time is required"),
  guests: yup
    .number()
    .min(1, "Minimum 1 guest")
    .max(20, "Maximum 20 guests")
    .required("Number of guests is required"),
  eventType: yup
    .string()
    .oneOf(["dinner", "birthday", "business", "other"] as const)
    .required("Event type is required"),
  comments: yup.string().optional(),
});

type FormData = {
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  guests: number;
  eventType: "dinner" | "birthday" | "business" | "other";
  comments?: string;
};

export function BookingForm() {
  const {
    availableSlots,
    isLoadingSlots,
    booking,
    isSubmitting,
    error,
    success,
    fetchSlots,
    submitBooking,
    reset,
  } = useBooking();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver(bookingSchema) as any,
    defaultValues: {
      guests: 2,
      eventType: "dinner",
    },
  });

  const selectedDate = watch("date");

  useEffect(() => {
    if (selectedDate) {
      fetchSlots(selectedDate);
      setValue("time", "");
    }
  }, [selectedDate, fetchSlots, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      await submitBooking(data as BookingFormData);
    } catch {
      // Error handled by hook
    }
  };

  if (success && booking) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-500" />
            <h2 className="text-display-small mb-2 text-lemon-green">
              Reservation Confirmed!
            </h2>
            <p className="mb-6 text-muted-foreground">
              Thank you {booking.name}, your reservation has been recorded.
            </p>
            <div className="mb-6 rounded-lg bg-muted p-4 text-left">
              <h3 className="mb-2 font-semibold">Reservation Details:</h3>
              <p>📅 Date: {new Date(booking.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
              <p>🕐 Time: {booking.time}</p>
              <p>👥 Guests: {booking.guests}</p>
              <p>📧 Confirmation sent to: {booking.email}</p>
            </div>
            <Button onClick={reset} className="bg-lemon-green hover:bg-lemon-green/90">
              New Reservation
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle className="text-display-small text-lemon-green">
          Reserve a Table
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {error && (
            <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-1">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                {...register("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@email.com"
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-1">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 312 555 0123"
                {...register("phone")}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests">Number of Guests *</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                max={20}
                {...register("guests", { valueAsNumber: true })}
                aria-invalid={!!errors.guests}
              />
              {errors.guests && (
                <p className="text-sm text-destructive">{errors.guests.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 flex-1">
              <Label>Date *</Label>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value ? (
                          format(field.value, "PPP", { locale: enUS })
                        ) : (
                          "Select a date"
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              {errors.date && (
                <p className="text-sm text-destructive">{errors.date.message}</p>
              )}
            </div>

            <div className="space-y-2 flex-1">
              <Label>Time *</Label>
              <Controller
                name="time"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={!selectedDate || isLoadingSlots}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue
                        placeholder={
                          isLoadingSlots
                            ? "Loading..."
                            : !selectedDate
                            ? "Select a date first"
                            : "Select a time"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSlots.length === 0 && !isLoadingSlots ? (
                        <div className="py-2 px-2 text-sm text-muted-foreground">
                          No slots available
                        </div>
                      ) : (
                        availableSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.time && (
                <p className="text-sm text-destructive">{errors.time.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Event Type *</Label>
            <Controller
              name="eventType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    {EVENT_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.eventType && (
              <p className="text-sm text-destructive">{errors.eventType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="comments">Comments (optional)</Label>
            <Textarea
              id="comments"
              placeholder="Allergies, special occasions, special requests..."
              {...register("comments")}
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-lemon-yellow text-lemon-dark hover:bg-lemon-yellow/90"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Booking in progress...
              </>
            ) : (
              "Confirm Reservation"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

