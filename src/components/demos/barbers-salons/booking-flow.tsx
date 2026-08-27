"use client";

import { useId, useMemo, useState } from "react";
import type { BarbersSalonsDemoContent, Service, TeamMember } from "@/content/demos/barbers-salons-demo-types";

interface BookingFlowProps {
  booking: BarbersSalonsDemoContent["booking"];
  visit: BarbersSalonsDemoContent["visit"];
  services: Service[];
  team: TeamMember[];
  initialServiceSlug?: string;
  initialStylistSlug?: string;
}

const SKIP_STYLIST = "__any__";

/** Parses one visit.hours entry's "10:00 AM – 7:00 PM" string into
 * minutes-since-midnight, or null for a "Closed" day. Loose, demo-grade
 * parsing — this only ever runs against Rowan's own content. */
function parseHoursRange(hours: string): { openMin: number; closeMin: number } | null {
  if (!hours || /closed/i.test(hours)) return null;
  const [openStr, closeStr] = hours.split("–").map((s) => s.trim());
  const toMinutes = (s: string) => {
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(s);
    if (!m) return null;
    let h = parseInt(m[1], 10) % 12;
    if (/PM/i.test(m[3])) h += 12;
    return h * 60 + parseInt(m[2], 10);
  };
  const openMin = toMinutes(openStr);
  const closeMin = toMinutes(closeStr);
  if (openMin == null || closeMin == null) return null;
  return { openMin, closeMin };
}

function formatMinutes(min: number) {
  let h = Math.floor(min / 60);
  const m = min % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${m.toString().padStart(2, "0")} ${ampm}`;
}

/** Builds the next several open calendar days (skipping any day whose
 * visit.hours entry reads "Closed") and, for each, a small set of demo
 * time slots spaced across that day's open hours — capped so the grid
 * stays scannable on a phone rather than listing every 15-minute mark. */
function buildAvailability(hours: BarbersSalonsDemoContent["visit"]["hours"], daysAhead = 21, maxDays = 8) {
  const byDayName = new Map(hours.map((h) => [h.day, h.hours]));
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const days: { iso: string; label: string; slots: string[] }[] = [];
  const today = new Date();

  for (let offset = 1; offset <= daysAhead && days.length < maxDays; offset++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const dayName = dayNames[d.getDay()];
    const range = parseHoursRange(byDayName.get(dayName) ?? "Closed");
    if (!range) continue;

    const rawSlots: number[] = [];
    for (let t = range.openMin; t <= range.closeMin - 45; t += 45) rawSlots.push(t);
    const step = Math.max(1, Math.ceil(rawSlots.length / 6));
    const slots = rawSlots.filter((_, i) => i % step === 0).map(formatMinutes);

    days.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      label: `${dayName.slice(0, 3)} ${d.getMonth() + 1}/${d.getDate()}`,
      slots,
    });
  }

  return days;
}

const cardBase =
  "w-full rounded-lg border px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#6B2737] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F1]";
const cardInactive = "border-[#E4D9C8] bg-white hover:border-[#8B6F47]";
const cardActive = "border-[#6B2737] bg-[#6B2737]/[0.05] ring-1 ring-[#6B2737]";

const inputClass =
  "w-full rounded-md border border-[#E4D9C8] bg-white px-3 py-2.5 text-sm text-[#241B16] outline-none transition-colors placeholder:text-[#8f8171] focus:border-[#6B2737] focus:ring-1 focus:ring-[#6B2737]";
const labelClass = "mb-1.5 block text-sm font-medium text-[#241B16]";

const priceFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * The honest booking demo: service → stylist → date/time → your info →
 * review, then a confirmation state that says plainly nothing was
 * actually scheduled (see BookingConfirmation below and
 * booking.disclaimer/confirmationBody in rowan-studio.ts). No real
 * availability is checked and no provider (Square Appointments, Fresha,
 * Booksy, Vagaro, Calendly, or otherwise) is connected — see the
 * project's honesty requirements.
 */
export function BookingFlow({ booking, visit, services, team, initialServiceSlug, initialStylistSlug }: BookingFlowProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [serviceSlug, setServiceSlug] = useState<string | undefined>(initialServiceSlug);
  const [stylistSlug, setStylistSlug] = useState<string | undefined>(initialStylistSlug);
  const [dateIso, setDateIso] = useState<string | undefined>(undefined);
  const [time, setTime] = useState<string | undefined>(undefined);
  const [contactMethod, setContactMethod] = useState(booking.contactMethodOptions[0] ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();

  const availability = useMemo(() => buildAvailability(visit.hours), [visit.hours]);
  const selectedService = services.find((s) => s.slug === serviceSlug);
  const selectedStylist = stylistSlug && stylistSlug !== SKIP_STYLIST ? team.find((m) => m.slug === stylistSlug) : undefined;
  const selectedDay = availability.find((d) => d.iso === dateIso);

  const eligibleStylists = selectedService
    ? team.filter((m) => !m.specialties || m.specialties.includes(selectedService.category))
    : team;

  const steps = booking.steps;
  const canContinue: boolean[] = [
    Boolean(serviceSlug),
    Boolean(stylistSlug),
    Boolean(dateIso && time),
    Boolean(name.trim() && (email.trim() || phone.trim())),
    true,
  ];

  function goTo(i: number) {
    setStepIndex(Math.max(0, Math.min(steps.length - 1, i)));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setStepIndex(0);
    setServiceSlug(undefined);
    setStylistSlug(undefined);
    setDateIso(undefined);
    setTime(undefined);
    setContactMethod(booking.contactMethodOptions[0] ?? "");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
  }

  if (submitted) {
    return (
      <BookingConfirmation
        booking={booking}
        summary={{
          service: selectedService,
          stylist: selectedStylist,
          dateLabel: selectedDay?.label,
          time,
          name,
        }}
        onReset={reset}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <ol className="flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Booking steps">
        {steps.map((step, i) => (
          <li key={step.key} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => i < stepIndex && goTo(i)}
              disabled={i > stepIndex}
              aria-current={i === stepIndex ? "step" : undefined}
              className={`flex h-8 min-w-8 items-center justify-center rounded-full border px-2.5 text-xs font-semibold transition-colors ${
                i === stepIndex
                  ? "border-[#6B2737] bg-[#6B2737] text-white"
                  : i < stepIndex
                    ? "border-[#8B6F47] bg-[#8B6F47]/10 text-[#6E5638] hover:bg-[#8B6F47]/20"
                    : "border-[#E4D9C8] bg-white text-[#8f8171]"
              }`}
            >
              {i < stepIndex ? "✓" : i + 1}
            </button>
            <span className={`hidden text-sm sm:inline ${i === stepIndex ? "font-semibold text-[#241B16]" : "text-[#8f8171]"}`}>
              {step.label}
            </span>
            {i < steps.length - 1 && <span className="h-px w-4 bg-[#E4D9C8] sm:w-6" aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl border border-[#E4D9C8] bg-white p-6 sm:p-8">
        {stepIndex === 0 && (
          <fieldset>
            <legend className="text-lg font-bold text-[#241B16]">Choose a service</legend>
            <div className="mt-4 space-y-2">
              {services.map((service) => (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setServiceSlug(service.slug)}
                  className={`${cardBase} ${serviceSlug === service.slug ? cardActive : cardInactive} flex items-center justify-between gap-4`}
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#241B16]">{service.name}</span>
                    <span className="mt-0.5 block text-xs text-[#8f8171]">
                      {service.category} · {service.durationMinutes} min
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-bold text-[#6B2737]">
                    {service.startingAt ? "From " : ""}
                    {priceFormatter.format(service.price)}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {stepIndex === 1 && (
          <fieldset>
            <legend className="text-lg font-bold text-[#241B16]">Choose a stylist</legend>
            <p className="mt-1 text-sm text-[#6B5D4F]">
              {selectedService ? `Showing stylists who work on ${selectedService.category.toLowerCase()}.` : "Pick someone, or no preference."}
            </p>
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => setStylistSlug(SKIP_STYLIST)}
                className={`${cardBase} ${stylistSlug === SKIP_STYLIST ? cardActive : cardInactive}`}
              >
                <span className="text-sm font-semibold text-[#241B16]">{booking.stylistStepSkipLabel}</span>
              </button>
              {eligibleStylists.map((member) => (
                <button
                  key={member.slug}
                  type="button"
                  onClick={() => setStylistSlug(member.slug)}
                  className={`${cardBase} ${stylistSlug === member.slug ? cardActive : cardInactive}`}
                >
                  <span className="block text-sm font-semibold text-[#241B16]">{member.name}</span>
                  <span className="mt-0.5 block text-xs text-[#8f8171]">{member.role}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {stepIndex === 2 && (
          <fieldset>
            <legend className="text-lg font-bold text-[#241B16]">Choose a date & time</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {availability.map((day) => (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => {
                    setDateIso(day.iso);
                    setTime(undefined);
                  }}
                  className={`rounded-md border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    dateIso === day.iso ? "border-[#6B2737] bg-[#6B2737] text-white" : "border-[#E4D9C8] bg-white text-[#241B16] hover:border-[#8B6F47]"
                  }`}
                >
                  {day.label}
                </button>
              ))}
            </div>

            {selectedDay && (
              <div className="mt-5">
                <p className="text-sm font-medium text-[#241B16]">Available times</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedDay.slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors ${
                        time === slot ? "border-[#6B2737] bg-[#6B2737] text-white" : "border-[#E4D9C8] bg-white text-[#241B16] hover:border-[#8B6F47]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </fieldset>
        )}

        {stepIndex === 3 && (
          <fieldset>
            <legend className="text-lg font-bold text-[#241B16]">Your info</legend>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-name`} className={labelClass}>
                  Full Name
                </label>
                <input id={`${formId}-name`} type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label htmlFor={`${formId}-contact-method`} className={labelClass}>
                  Preferred Contact Method
                </label>
                <select
                  id={`${formId}-contact-method`}
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className={inputClass}
                >
                  {booking.contactMethodOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${formId}-email`} className={labelClass}>
                  Email
                </label>
                <input id={`${formId}-email`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`${formId}-phone`} className={labelClass}>
                  Phone
                </label>
                <input id={`${formId}-phone`} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor={`${formId}-notes`} className={labelClass}>
                Notes (optional)
              </label>
              <textarea
                id={`${formId}-notes`}
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`${inputClass} resize-none`}
                placeholder="Anything we should know before your appointment?"
              />
            </div>
            <p className="mt-3 text-xs text-[#8f8171]">Enter at least an email or a phone number.</p>
          </fieldset>
        )}

        {stepIndex === 4 && (
          <div>
            <h3 className="text-lg font-bold text-[#241B16]">Review your appointment</h3>
            <dl className="mt-4 divide-y divide-[#F0E8DA] rounded-lg border border-[#E4D9C8]">
              <ReviewRow label="Service" value={selectedService ? `${selectedService.name} — ${priceFormatter.format(selectedService.price)}` : "—"} />
              <ReviewRow label="Stylist" value={selectedStylist ? selectedStylist.name : booking.stylistStepSkipLabel} />
              <ReviewRow label="Date & Time" value={selectedDay && time ? `${selectedDay.label}, ${time}` : "—"} />
              <ReviewRow label="Name" value={name || "—"} />
              <ReviewRow label="Contact" value={[email, phone].filter(Boolean).join(" · ") || "—"} />
              <ReviewRow label="Preferred Contact Method" value={contactMethod} />
              {notes && <ReviewRow label="Notes" value={notes} />}
            </dl>
            <p className="mt-4 rounded-lg border border-[#E4D9C8] bg-[#FAF7F1] p-3.5 text-xs leading-relaxed text-[#6B5D4F]">
              {booking.disclaimer}
            </p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#F0E8DA] pt-6">
          <button
            type="button"
            onClick={() => goTo(stepIndex - 1)}
            disabled={stepIndex === 0}
            className="inline-flex items-center justify-center rounded-md border border-[#E4D9C8] px-5 py-2.5 text-sm font-semibold text-[#241B16] transition-colors hover:bg-[#F0E8DA] disabled:pointer-events-none disabled:opacity-0"
          >
            Back
          </button>

          {stepIndex < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => goTo(stepIndex + 1)}
              disabled={!canContinue[stepIndex]}
              className="inline-flex items-center justify-center rounded-md bg-[#6B2737] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center justify-center rounded-md bg-[#6B2737] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
            >
              {booking.submitLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-xs font-semibold uppercase tracking-wide text-[#8f8171]">{label}</dt>
      <dd className="text-sm font-medium text-[#241B16] sm:text-right">{value}</dd>
    </div>
  );
}

interface BookingConfirmationProps {
  booking: BarbersSalonsDemoContent["booking"];
  summary: {
    service?: Service;
    stylist?: TeamMember;
    dateLabel?: string;
    time?: string;
    name: string;
  };
  onReset: () => void;
}

/** The honest-demo confirmation — clearly labeled "(demo)" in the
 * heading, explicitly says nothing was actually scheduled, and names
 * what a real integration could connect to, per booking.confirmationBody
 * in rowan-studio.ts. Same role="status" + reset pattern as every other
 * demo form in this library. */
function BookingConfirmation({ booking, summary, onReset }: BookingConfirmationProps) {
  return (
    <div className="mx-auto max-w-xl text-center" role="status">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#6B2737] bg-[#6B2737]/10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" stroke="#6B2737" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h2 className="mt-5 text-2xl font-bold text-[#241B16]">{booking.confirmationHeading}</h2>
      <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-[#6B5D4F]">{booking.confirmationBody}</p>

      <dl className="mx-auto mt-6 max-w-sm divide-y divide-[#F0E8DA] rounded-lg border border-[#E4D9C8] bg-white text-left">
        {summary.service && <ReviewRow label="Service" value={summary.service.name} />}
        <ReviewRow label="Stylist" value={summary.stylist ? summary.stylist.name : booking.stylistStepSkipLabel} />
        {summary.dateLabel && summary.time && <ReviewRow label="Date & Time" value={`${summary.dateLabel}, ${summary.time}`} />}
        {summary.name && <ReviewRow label="Name" value={summary.name} />}
      </dl>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center rounded-md bg-[#6B2737] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#551E2B]"
        >
          Book Another Appointment
        </button>
        <a
          href="/examples/barbers-salons"
          className="inline-flex items-center justify-center rounded-md border border-[#E4D9C8] px-6 py-3 text-sm font-semibold text-[#241B16] transition-colors hover:bg-[#F0E8DA]"
        >
          Back to Rowan Studio
        </a>
      </div>
    </div>
  );
}
