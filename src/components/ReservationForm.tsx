import { useState } from "react";
import type { FormEvent } from "react";
import { HOTELS, BILLING_ENTITIES } from "../constants";
import { saveReservation } from "../storage";
import type { Reservation } from "../types";

export function ReservationForm() {
  const [guestName, setGuestName] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [billingEntity, setBillingEntity] = useState("");
  const [preferredHotel, setPreferredHotel] = useState("");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!guestName || !arrivalDate || !departureDate || !billingEntity || !preferredHotel) {
      setError("Vyplňte prosím všechna povinná pole.");
      return;
    }

    if (departureDate <= arrivalDate) {
      setError("Datum odjezdu musí být po datu příjezdu.");
      return;
    }

    const reservation: Reservation = {
      id: crypto.randomUUID(),
      guestName,
      arrivalDate,
      departureDate,
      billingEntity,
      preferredHotel,
      notes,
      status: "Nová",
      createdAt: new Date().toISOString(),
    };

    saveReservation(reservation);
    setSuccess(true);
    setGuestName("");
    setArrivalDate("");
    setDepartureDate("");
    setBillingEntity("");
    setPreferredHotel("");
    setNotes("");
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit}>
      <h2>Nová žádost o ubytování</h2>

      {success && (
        <div className="message message-success">
          Žádost byla úspěšně odeslána! Recepce ji zpracuje.
        </div>
      )}
      {error && <div className="message message-error">{error}</div>}

      <label>
        Jméno hosta *
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Jan Novák"
        />
      </label>

      <div className="form-row">
        <label>
          Datum příjezdu *
          <input
            type="date"
            value={arrivalDate}
            onChange={(e) => setArrivalDate(e.target.value)}
          />
        </label>
        <label>
          Datum odjezdu *
          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
          />
        </label>
      </div>

      <label>
        Fakturační subjekt *
        <select
          value={billingEntity}
          onChange={(e) => setBillingEntity(e.target.value)}
        >
          <option value="">— Vyberte subjekt —</option>
          {BILLING_ENTITIES.map((entity) => (
            <option key={entity} value={entity}>
              {entity}
            </option>
          ))}
        </select>
      </label>

      <label>
        Preferovaný hotel *
        <select
          value={preferredHotel}
          onChange={(e) => setPreferredHotel(e.target.value)}
        >
          <option value="">— Vyberte hotel —</option>
          {HOTELS.map((hotel) => (
            <option key={hotel} value={hotel}>
              {hotel}
            </option>
          ))}
        </select>
      </label>

      <label>
        Poznámky
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Speciální požadavky, pozdní příjezd apod."
        />
      </label>

      <button type="submit">Odeslat žádost</button>
    </form>
  );
}
