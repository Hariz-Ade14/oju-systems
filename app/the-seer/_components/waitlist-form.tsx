"use client";

import { useState, type FormEvent } from "react";

const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Egypt",
  "Rwanda",
  "United Kingdom",
  "United States",
  "Canada",
  "Other",
];

const INTERESTS = [
  "Personal use",
  "Real estate & architecture",
  "Retail & commerce",
  "Media, entertainment & creative",
  "Education",
  "Healthcare",
  "Marketing & experiential",
  "Other",
];

const fieldClass =
  "w-full rounded-xl border border-hairline bg-field px-6 py-4 text-base leading-6 text-ink placeholder:text-[#9ca3af] focus:border-brand focus:outline-none";
const labelClass = "text-xs leading-[18px] font-medium tracking-[0.05em] text-ink/50 uppercase";

/**
 * There is no waitlist backend yet, so submitting opens the visitor's email app
 * with their details filled in, addressed to hello@ojusystems.com.
 * TODO: replace with a real submission endpoint once one exists.
 */
export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Country: ${data.get("country")}`,
      `Area of interest: ${data.get("interest")}`,
    ].join("\n");
    window.location.href = `mailto:hello@ojusystems.com?subject=${encodeURIComponent(
      "Join The Seer waitlist",
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <label className="flex flex-col gap-2.5 pt-1">
        <span className={labelClass}>Full name</span>
        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Enter your name"
          className={fieldClass}
        />
      </label>
      <label className="flex flex-col gap-2.5 pt-1">
        <span className={labelClass}>Email address</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="email@example.com"
          className={fieldClass}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2.5 pt-1">
          <span className={labelClass}>Country</span>
          <select name="country" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select Country
            </option>
            {COUNTRIES.map((country) => (
              <option key={country}>{country}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2.5 pt-1">
          <span className={labelClass}>Area of interest</span>
          <select name="interest" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select Interest
            </option>
            {INTERESTS.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
        </label>
      </div>
      <button
        type="submit"
        className="w-full rounded-2xl bg-brand py-5 text-base leading-6 font-bold text-white uppercase shadow-[0_0_15px_#ff65004d] transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        Join the waitlist
      </button>
      <p role="status" className="text-center text-sm leading-5 text-ink/60 empty:-mt-6">
        {submitted &&
          "Your email app should open with your details filled in. Send it to join the waitlist."}
      </p>
    </form>
  );
}
