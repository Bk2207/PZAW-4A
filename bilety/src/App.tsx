import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

interface GuestProps{
  id : number;
  name: string;
  email : string;
  phone : string;
  ticketType : string;
  deleteFuncRef? : any;
}

interface FormProps{
  UpdateGuests : any;
}

function Form( { UpdateGuests } : FormProps ){
  const [currentFormData, setCurrentFormData] = useState({
    id : Date.now(),
    name: "",
    email : "",
    phone : "",
    ticketType : ""
  });

  const [formErrors, setFormErrors] = useState(
    [
      "Name not long enough or empty",
      "Phone number must be 9 numbers long",
      "No ticket option was chosen",
      "Email doesnt include @ or .",
    ]
  );

  function ChangeFormValue(event : React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
    let {id, value} = event.target;

    setCurrentFormData(prev => ({
      ...prev,
     [id] : value
    }));
  }

  function VliadateForm(){
    let errors = [];

    let splitName = currentFormData.name.split(" ");

    if(currentFormData.name.length < 3 || currentFormData.name == null){
      errors.push("Name not long enough or empty");
    }
    else{
      if(splitName[0].charAt(0) == splitName[0].charAt(0).toLowerCase() || splitName[1].charAt(0) == splitName[1].charAt(0).toLowerCase()){
        errors.push("First letter of name and/or lastname should be uppercase");
      }
    }

    if(!currentFormData.email.includes("@") || !currentFormData.email.includes(".")){
      errors.push("Email doesnt include @ or .");
    }

    if(currentFormData.phone.replaceAll(" ", "").length == 10){
      errors.push("Phone number must be 9 numbers long");
    }

    if(currentFormData.ticketType == ""){
      errors.push("No ticket option was chosen");
    }

    setFormErrors(errors);
  }

  function Submit(event : React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    let tmpPhone = `+48${currentFormData.phone}`;

    let tmpFormData = {...currentFormData};

    tmpFormData.phone = tmpPhone;

    if(formErrors.length == 0){
      UpdateGuests(tmpFormData);

      setCurrentFormData({
        id : Date.now(),
        name : "",
        email : "",
        phone : "",
        ticketType : ""
      });

      setFormErrors([
      "Name not long enough or empty",
      "Phone number must be 9 numbers long",
      "No ticket option was chosen",
      "Email doesnt include @ or .",
      ]);
    }
    else{
      console.log("Fix the errors first");
      console.log(formErrors);
    }
  }

  return(
    <form onSubmit={Submit}>
      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>
        <input
          type="text"
          id="name"
          value={currentFormData.name}
          onChange={ event => { ChangeFormValue(event); VliadateForm();  } }
          className="form-control"
          placeholder="Jan Kowalski"
        />
        
        <label className="form-label">
          Adres email
        </label>
        <input
          type="text"
          id="email"
          value={currentFormData.email}
          onChange={ event => { ChangeFormValue(event); VliadateForm();  } }
          className="form-control"
          placeholder="Jan@Kowalski.com"
        />
        
        <label className="form-label">
          Numer telefonu
        </label>
        <input
          type="text"
          id="phone"
          value={currentFormData.phone}
          onChange={ event => { ChangeFormValue(event); VliadateForm();  } }
          className="form-control"
          placeholder="000 000 000"
        />

        <label className="form-label">
          Rodzaj biletu
        </label><br/>
        <select className="form-control" value={currentFormData.ticketType} id="ticketType" onChange={ event => { ChangeFormValue(event); VliadateForm(); } }>
          <option value="">Wybierz rodzaj biletu</option>
          <option value="Standard">Standard</option>
          <option value="Student">Student</option>
          <option value="VIP">VIP</option>
          <option value="Premium">Premium</option>
          <option value="Speaker">Speaker</option>
        </select>

        <div className="">
          {formErrors.map(error => <> {error} <br/> </>)}
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100">
        Dodaj uczestnika
      </button>

    </form>
  );
}

function GuestItem( Guest : GuestProps ){
  let splitName = Guest.name.split(" ");
  let initials = `${splitName[0].charAt(0)}${splitName[1].charAt(0)}`;
  return(
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">
          {initials}
        </div>

      <div className="flex-grow-1">
        <div className="fw-semibold">
          {Guest.name}
        </div>
        
        <div className="small text-secondary">
          {Guest.email}
        </div>
        
        <div className="small text-secondary">
            {Guest.phone} 
        </div>
        
      </div>

      <div className="text-end">
        <span className="badge bg-primary">
          {Guest.ticketType}
        </span>
        
        <div className="mt-2">
          <button
          className="btn btn-sm btn-outline-danger"
          type="button" 
          onClick={() => Guest.deleteFuncRef(Guest)} >
            Usuń
          </button>
        </div>
      </div>
    </div>
  </article>
  );
}

function App() {
  const [Guests, setGuests] = useState([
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
  ]);

  const [Filter, setFilter] = useState(
    {
      TicketType :  'Wszystkie',
      NameFilter : ''
    }
  );

  function handleFiltersChange(event : React.ChangeEvent<HTMLSelectElement | HTMLButtonElement>){
    let {id, value} = event.target;

    setFilter(prev => ({
      ...prev,
      [id] : value
    }));

    console.log(Filter);
  }

  function handleNameFilterMapping(GuestData : GuestProps){
    if(Filter.NameFilter == ''){ return true; }
    else{ return GuestData.name.includes(Filter.NameFilter); }
  }

  function handleTicketFilter(GuestData : GuestProps){
    if(Filter.TicketType == 'Wszystkie'){ return true; }
    else{ return GuestData.ticketType == Filter.TicketType; }
  }

  function setGuestList(GuestData : GuestProps){
    setGuests(prev => prev.concat(GuestData));
  }

  function deleteGuestFromList(GuestData : GuestProps){
    setGuests(prev => prev.filter(prevItem => prevItem.id != GuestData.id))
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
            Kiewszyn Bartosz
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
                {Guests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10 - Guests.length}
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
                  {Guests.length != 10 ? "Rejestracja otwarta" : "Rejestracja zamknięta"}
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

              {Guests.length != 10 && <Form UpdateGuests={setGuestList} /> }
              {Guests.length == 10 && "Przepraszamy, wszystkie miejsca zostały już zajęte!"}
              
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
                  {Guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    id="NameFilter"
                    value={Filter.NameFilter}
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                    onChange={e => handleFiltersChange(e)}
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select" id="TicketType" value={Filter.TicketType} onChange={e => handleFiltersChange(e)}>
                    <option value="Wszystkie">Wszystkie bilety</option>
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {Guests
                .filter(guest => handleNameFilterMapping(guest))
                .filter(guest => handleTicketFilter(guest))
                .map(guest => <GuestItem id={guest.id} name={guest.name} email={guest.email} phone={guest.phone} ticketType={guest.ticketType} deleteFuncRef={deleteGuestFromList} /> )}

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