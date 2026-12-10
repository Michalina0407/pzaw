import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}



function handleSubmit(_event: React.FormEvent<HTMLFormElement>) {
      alert("Formularz został wysłany!");
}



function GuestItem({name, email, phone, ticketType}: Guest){

  const initials = name.split(" ").map((word) => word[0]).join("");

  return (
    <div>
      <p>{name}</p>
      <p>{email}</p>
      <p>{phone}</p>
      <p>{ticketType}</p>
      <p>{initials}</p>
    </div>
  




  )
}
  



function App() {

 





  const [nameandlast, setnameandlast] = useState("");
const [mail, setMail] = useState("");
const [telephone, setTelephone] = useState("");
const [tickType, setTickType] = useState("");

// const [characters, setCharacters] = useState<typeof initialGuests[]>([]);

// function showGuests (newGuest: typeof initialGuests) {
//     setCharacters(prev => [...prev, newGuest]);
//   }

function ValidateMail(){

}

function ValidateTel(){

}


  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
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
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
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
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={handleSubmit} >

                <div className="mb-3">
                  <label htmlFor='name' className="form-label">
                    Imię i nazwisko
                  </label>
                  <input type="text" id="name" name="name" value={nameandlast}  onChange={(event) => setnameandlast(event.target.value)}/> 
                  <br></br>
                  <label htmlFor='email'>Adres e-mail</label>
                  <input 
                    type="email"
                    id = "email"
                    value = {mail}
                    placeholder="jan@example.com"
                     onChange={(event) => setMail(event.target.value)}
                    />
                    <br></br>
                    <label htmlFor='phoneNo'>Numer telefonu (z kierunkowym)</label>
                  <input type='tel' id='phoneNo' name='phoneNo' value={telephone}  onChange={(event) => setTelephone(event.target.value)}
                  onBlur={() => { 
                      if (telephone.length > 12) {
                        alert("za duzo znakow");
                        setTelephone(telephone.slice(0, 12)); 
                        
                      }else if (telephone.length < 1){
                        alert("nie moze byc puste")
                      } 
                      if (telephone.length < 9) {
                        alert("za malo znakow");
                      }
                      if (telephone.length == 12){
                        if (telephone.at(0) !== "+"){
                          alert("niepoprawny numer")
                        }
                      }
                      
                    }}
                  />
                  
                  <br></br>
                  <label htmlFor = 'ticketType' >Rodzaj biletu</label>
                  <select id="ticketType" name="ticketType" value={tickType}  onChange={(event) => setTickType(event.target.value)}> 
                    <option value="standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                  </select>


                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>
                </div>


                {/* TODO: Registration form */}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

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

                {initialGuests.map((guest) => (
                  <GuestItem key={guest.id} {...guest} />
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
  )
}

export default App
