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


function GuestItem({id, name, email, phone, ticketType, onDelete }: GuestItemProps) {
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
            <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => onDelete(id)}>
              Usuń
            </button>
          </div>
        </div>

      </div>
    </article>
  );
}

interface GuestFormData{
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

const emptyForm: GuestFormData = {
  name: "",
  email: "",
  phone: "",
  ticketType: "Standard",
};

interface GuestFormProps {
  onAddGuest: (newGuest: Omit<Guest, "id">) => void; //guest ale bez id
}

function GuestForm({ onAddGuest }: GuestFormProps){
  const [formData, setFormData] = useState<GuestFormData>(emptyForm);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target; //event target to input
    setFormData({ ...formData, [name]: value });
  }

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  onAddGuest({
    name: formData.name,
    email:formData.email,
    phone: formData.phone,
    ticketType: formData.ticketType,
  });



  setFormData(emptyForm);
  // alert("Formularz został wysłany!");
}

  return(
    <form onSubmit={handleSubmit}>
       <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Imię i nazwisko
        </label>
        <input
          type="text"
          className="form-control"
          id="name"
          name="name"
          placeholder="Jan Kowalski"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="text"
          className="form-control"
          id="email"
          name="email"
          placeholder="jan@example.com"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="phone" className="form-label">
          Numer telefonu
        </label>
        <input
          type="text"
          className="form-control"
          id="phone"
          name="phone"
          placeholder="501123456"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="ticketType" className="form-label">
          Rodzaj biletu
        </label>
        <select
          className="form-select"
          id="ticketType"
          name="ticketType"
          value={formData.ticketType}
          onChange={handleChange}
        >
          <option value="">Wybierz rodzaj biletu</option>
          <option value="standard">Standard</option>
          <option value="student">Student</option>
          <option value="vip">VIP</option>
          <option value="premium">Premium</option>
          <option value="speaker">Speaker</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary">
        Dodaj uczestnika
      </button>
    </form>
  )

}

const MAX_GUESTS = 10;

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const freeSpots = MAX_GUESTS - guests.length;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ticketType, setTicketType] = useState("");


  function AddGuest(newGuest: Omit<Guest, "id">){
    const newId = guests.length > 0 ? Math.max(...guests.map((guest) => guest.id)) + 1 : 1;
    setGuests([...guests,{id: newId, ...newGuest}]);   //tamci i nowy
  } 

  function deleteGuest(id: number){
    setGuests(guests.filter((guest) => guest.id !== id)); //id inne niz usuwane
  }

  // const [characters, setCharacters] = useState<typeof initialGuests[]>([]);

  // function showGuests (newGuest: typeof initialGuests) {
  //     setCharacters(prev => [...prev, newGuest]);
  //   }

  // function ValidateMail() {}

  // function ValidateTel() {}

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
                {guests.length}<span className="fs-6 text-secondary">/ {MAX_GUESTS}</span>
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
                  Rejestracja otwarta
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

              <GuestForm onAddGuest={AddGuest} />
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

                <span className="badge bg-primary">{guests.length} uczestników</span>
              </div>

              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}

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
