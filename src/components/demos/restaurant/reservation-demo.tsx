"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import type { RestaurantDemoContent } from "@/content/demos/restaurant-demo-types";

interface ReservationDemoProps {
  reservations: RestaurantDemoContent["reservations"];
  phone: string;
  phoneHref: string;
}

/** Today's date as YYYY-MM-DD, computed client-side only. This page can
 * be statically generated at build time, so a server-computed "today"
 * would go stale the moment a day passes — safer to leave the date
 * input's `min` unset during SSR (a no-JS visitor can still pick any
 * date; harmless for a demo that never books anything) and fill it in
 * once the client actually knows what day it is. */
function todayIso(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function ReservationDemo({ reservations, phone, phoneHref }: ReservationDemoProps) {
  // Deliberately NOT a useState lazy initializer: that runs during the
  // hydration render too, and computing a real date there (client) vs
  // "" (server, since todayIso can't know "today" during SSR) is
  // exactly what produces a server/client hydration mismatch. Starting
  // at "" keeps the client's first render identical to the server's,
  // then this effect fills in the real value right after — the same
  // deferred-to-effect pattern used in the /start form's draft
  // restore, and for the same reason.
  const [minDate, setMinDate] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration "today" fill-in, see comment above
    setMinDate(todayIso());
  }, []);
  const [partySize, setPartySize] = useState(String(reservations.partySizes[1] ?? 2));
  const [date, setDate] = useState("");
  const [time, setTime] = useState(reservations.timeSlots[0] ?? "");
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend, no OpenTable/Resy/Tock, nothing actually booked — see
    // reservations.demoDisclaimer, which is shown verbatim below. This
    // only demonstrates the front-end interaction SHENOVA could wire
    // up to a real reservation system for an actual client.
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setDate("");
    setTime(reservations.timeSlots[0] ?? "");
    setPartySize(String(reservations.partySizes[1] ?? 2));
  }

  return (
    <section id="reservations" className="bg-[#F7F1E6] py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d5b8] bg-[#FBF6EC] px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[#8a6a52]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A23E32]" />
            {reservations.eyebrow}
          </div>
          <h2 className="mt-6 font-['Fraunces_Variable'] text-balance text-3xl italic leading-tight text-[#2c1d14] sm:text-4xl">
            {reservations.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty leading-relaxed text-[#5c4636]">
            {reservations.body}
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#e3d5b8] bg-[#FBF6EC] p-6 sm:p-8">
          {submitted ? (
            <div className="text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#A23E32] bg-[#A23E32]/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <polyline
                    points="20 6 9 17 4 12"
                    stroke="#A23E32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-['Fraunces_Variable'] text-xl italic text-[#2c1d14]">
                Request received — demo only
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-pretty text-sm leading-relaxed text-[#5c4636]">
                {reservations.demoDisclaimer}
              </p>
              <p className="mt-4 text-sm text-[#5c4636]">
                Party of {partySize} · {date || "a date"} · {time}
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-[#2c1d14]/20 px-5 py-2.5 text-sm font-semibold text-[#2c1d14] transition-colors hover:bg-[#2c1d14] hover:text-[#F7F1E6]"
              >
                Start over
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${formId}-party`}
                    className="mb-1.5 block text-sm font-medium text-[#2c1d14]"
                  >
                    Party size
                  </label>
                  <select
                    id={`${formId}-party`}
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="w-full rounded-xl border border-[#e3d5b8] bg-[#F7F1E6] px-3 py-3 text-sm text-[#2c1d14] outline-none focus:border-[#A23E32] focus:ring-2 focus:ring-[#A23E32]/25"
                  >
                    {reservations.partySizes.map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-time`}
                    className="mb-1.5 block text-sm font-medium text-[#2c1d14]"
                  >
                    Time
                  </label>
                  <select
                    id={`${formId}-time`}
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-[#e3d5b8] bg-[#F7F1E6] px-3 py-3 text-sm text-[#2c1d14] outline-none focus:border-[#A23E32] focus:ring-2 focus:ring-[#A23E32]/25"
                  >
                    {reservations.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor={`${formId}-date`}
                  className="mb-1.5 block text-sm font-medium text-[#2c1d14]"
                >
                  Date
                </label>
                <input
                  id={`${formId}-date`}
                  type="date"
                  required
                  min={minDate || undefined}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#e3d5b8] bg-[#F7F1E6] px-3 py-3 text-sm text-[#2c1d14] outline-none focus:border-[#A23E32] focus:ring-2 focus:ring-[#A23E32]/25"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#A23E32] px-6 py-3.5 text-sm font-semibold text-[#F7F1E6] transition-colors hover:bg-[#8B3226]"
              >
                Request Reservation
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-[#8a6a52]">
                {reservations.note}{" "}
                <a href={phoneHref} className="font-medium text-[#A23E32]">
                  {phone}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
