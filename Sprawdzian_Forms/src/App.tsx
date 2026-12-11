import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useState } from "react";

const initialGuests: Guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "Standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "VIP",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "Student",
  },
];

interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

interface GuestItemProps extends Guest {
  onDelete: (id: number) => void;
}

function GuestItem({
  id,
  name,
  email,
  phone,
  ticketType,
  onDelete,
}: GuestItemProps) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{initials}</div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{name}</div>
          <div className="small text-secondary">{email}</div>
          <div className="small text-secondary">{phone}</div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">{ticketType}</span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={() => onDelete(id)}
            >
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface GuestFormData {
  name: string;
  email: string;
  phoneNo: string;
  ticketType: string;
}

const emptyForm: GuestFormData = {
  name: "",
  email: "",
  phoneNo: "",
  ticketType: "",
};

interface GuestsFormErrors {
  name: string;
  email: string;
  phoneNo: string;
  ticketType: string;
}

const emptyErrors: GuestsFormErrors = {
  name: "",
  email: "",
  phoneNo: "",
  ticketType: "",
};

interface GuestFormProps {
  onAddGuest: (newGuest: Omit<Guest, "id">) => void; //guest ale bez id
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  //cos,@,cos,kropka,cos     bez spacji
}

function isValidPhone(phone: string): boolean {
  const cleanPhone = phone.replaceAll(" ", "");
  if (cleanPhone.startsWith("+")) {
    return /^\+\d{11}$/.test(cleanPhone);
  }
  return /^\d{9}$/.test(cleanPhone);
}

function isNameValid(name: string): string {
  const trimmedName = name.trim();
  if (trimmedName === "") {
    return "Imię i nazwisko nie mogą być puste";
  }
  if (trimmedName.length < 3) {
    return "Imię i nazwisko musi mieć co najmniej 3 znaki";
  }

  const words = trimmedName.split(" ");
  const allCaps = words.every((word) => word[0] === word[0].toUpperCase());
  if (!allCaps) {
    return "Imie i nazwisko muszą się zaczynać od wielkiej litery";
  }

  return "";
}

function GuestForm({ onAddGuest }: GuestFormProps) {
  const [formData, setFormData] = useState<GuestFormData>(emptyForm);
  const [errors, setErrors] = useState<GuestsFormErrors>(emptyErrors);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target; //event target to input
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const newErrors: GuestsFormErrors = { ...emptyErrors };

    if (!isValidEmail(formData.email)) {
      newErrors.email = "Niepoprawny adres email";
    }
    if (!isValidPhone(formData.phoneNo)) {
      newErrors.phoneNo = "Niepoprawny numer telefonu";
    }
    if (isNameValid(formData.name) !== "") {
      newErrors.name = isNameValid(formData.name);
    }

    const validTickets = ["Standard", "Student", "VIP", "Premium", "Speaker"];
    if (!validTickets.includes(formData.ticketType)) {
      newErrors.ticketType = "Wybierz rodzaj biletu";
    }
    setErrors(newErrors);

    if (Object.values(newErrors).some((error) => error !== "")) {
      return;
    }

    const cleanPhone = formData.phoneNo.replaceAll(" ", "");
    const phone = cleanPhone.startsWith("+") ? cleanPhone : "+48" + cleanPhone;

    onAddGuest({
      name: formData.name,
      email: formData.email,
      phone: phone,
      ticketType: formData.ticketType,
    });

    setFormData(emptyForm);
    setErrors(emptyErrors);
    setSubmitted(false);
  }

  function fieldClass(base: string, error: string): string {
    if (error) return base + " is-invalid";
    if (submitted) return base + " is-valid";
    return base;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Imię i nazwisko
        </label>
        <input
          type="text"
          className={fieldClass("form-control", errors.name)}
          id="name"
          name="name"
          placeholder="Jan Kowalski"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="text"
          className={fieldClass("form-control", errors.email)}
          id="email"
          name="email"
          placeholder="jan@example.com"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="phoneNo" className="form-label">
          Numer telefonu
        </label>
        <input
          type="text"
          className={fieldClass("form-control", errors.phoneNo)}
          id="phoneNo"
          name="phoneNo"
          placeholder="501123456"
          value={formData.phoneNo}
          onChange={handleChange}
        />
        {errors.phoneNo && (
          <div className="invalid-feedback">{errors.phoneNo}</div>
        )}
      </div>
      <div className="mb-3">
        <label htmlFor="ticketType" className="form-label">
          Rodzaj biletu
        </label>
        <select
          className={fieldClass("form-select", errors.ticketType)}
          id="ticketType"
          name="ticketType"
          value={formData.ticketType}
          onChange={handleChange}
        >
          <option value="">Wybierz rodzaj biletu</option>
          <option value="Standard">Standard</option>
          <option value="Student">Student</option>
          <option value="VIP">VIP</option>
          <option value="Premium">Premium</option>
          <option value="Speaker">Speaker</option>
        </select>
        {errors.ticketType && (
          <div className="invalid-feedback">{errors.ticketType}</div>
        )}
      </div>
      <button type="submit" className="btn btn-primary">
        Dodaj uczestnika
      </button>
    </form>
  );
}

const MAX_GUESTS = 10;

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const freeSpots = MAX_GUESTS - guests.length;
  const isFull = guests.length >= MAX_GUESTS;

  function addGuest(newGuest: Omit<Guest, "id">) {
    if (guests.length >= MAX_GUESTS) {
      return;
    }

    const newId =
      guests.length > 0 ? Math.max(...guests.map((guest) => guest.id)) + 1 : 1;
    setGuests([...guests, { id: newId, ...newGuest }]); //tamci i nowy
  }

  function deleteGuest(id: number) {
    setGuests(guests.filter((guest) => guest.id !== id)); //id inne niz usuwane
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length}
                <span className="fs-6 text-secondary">/ {MAX_GUESTS}</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div className="display-6 fw-bold text-success">{freeSpots}</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  <span
                    className={
                      "badge fs-6 " + (isFull ? "bg-danger" : "bg-success")
                    }
                  >
                    {isFull ? "Brak wolnych miejsc" : "Rejestracja otwarta"}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>
              {isFull ? (
                <div className="alert alert-warning mb-0">
                  Wszystkie miejsca zajęte!
                </div>
              ) : (
                <GuestForm onAddGuest={addGuest} />
              )}
            </section>
          </div>

          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div
                className="d-flex justify-content-between
                            align-items-center mb-3"
              >
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>
              </div>

              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {guests.map((guest) => (
                  <GuestItem key={guest.id} {...guest} onDelete={deleteGuest} />
                ))}
              </div>

              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>
            </section>
          </div>
        </div>

        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>
      </main>
    </>
  );
}

export default App;
