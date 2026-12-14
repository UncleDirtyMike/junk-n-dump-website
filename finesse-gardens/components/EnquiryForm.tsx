"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const services = ["Gardening", "Landscaping", "Tree services", "Waste removal", "Not sure yet"];

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          suburb: data.get("suburb"),
          service: data.get("service"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(
          payload.message ||
            `The enquiry could not be sent. Please call ${site.phoneDisplay} or email ${site.email}.`,
        );
        return;
      }
      setStatus("sent");
      setMessage(payload.message || "Thanks. Your enquiry has been sent.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`The enquiry could not be sent. Please call ${site.phoneDisplay} or email ${site.email}.`);
    }
  }

  return (
    <form className="panel" style={{ padding: "1.2rem", display: "grid", gap: "0.9rem" }} onSubmit={onSubmit}>
      <label>
        Name
        <input className="field" name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        Phone
        <input className="field" name="phone" type="tel" autoComplete="tel" required maxLength={40} />
      </label>
      <label>
        Email
        <input className="field" name="email" type="email" autoComplete="email" required maxLength={160} />
      </label>
      <label>
        Suburb
        <input className="field" name="suburb" autoComplete="address-level2" required maxLength={80} />
      </label>
      <label>
        Service
        <select className="field" name="service" required defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea className="field" name="message" required maxLength={4000} />
      </label>
      <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn btn-pop" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {message ? (
        <p role="status" style={{ margin: 0 }}>
          {message}
          {status === "error" ? (
            <>
              {" "}
              Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}
