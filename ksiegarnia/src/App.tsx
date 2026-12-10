import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.css"; 


interface BookProps{
  id : string;
  title : string;
  coverImg : string;
  discountedPrice : any;
  originalPrice : number;
  authors : string[];
  category : string;
  carrier : string;
  availableCopies : number;
  addToCartFuncRef: (id : string) => void;
}

interface CartItemProps{
  id : string, 
  title : string, 
  coverImg : string, 
  originalPrice : number, 
  count : number,
  addItemToCartFuncRef: (id : string) => void;
  decreaseItemFromCartRef: (id : string) => void;
}

function Book( { id, title, coverImg, discountedPrice, originalPrice, authors, category, carrier, availableCopies, addToCartFuncRef } : BookProps ){
  return(
    <div className="col-6 col-md-4 col-xl-3">
      <article className="card h-100 shadow-sm">
        <img
          src={coverImg}
          className="card-img-top"
          alt="tytuł_książki"
          style={ { height: "190px", objectFit: "scale-down" }}
        />

      <div className="card-body">
        <small className="text-secondary">
          {category}
        </small>

        <h6 className="card-title mt-1">
            {title}
        </h6>

        <p className="text-secondary small mb-2">
          {authors.map(author => <> {author} <br/> </> )}
        </p>

        <h6 className="text-primary">
          <s className="text-danger">
            {originalPrice} zł
          </s>
          {discountedPrice && <> {discountedPrice}</> }
        </h6>

        <p className="text-secondary small mb-1">
          Dostępne {availableCopies} sztuk
        </p>

        <div className="d-flex gap-1">
          <button className="btn btn-primary btn-sm flex-grow-1" onClick={() => addToCartFuncRef(id)}>
            Dodaj do koszyka
          </button>
        </div>
      </div>
      </article>
    </div>
  );
}

function CartItem( { id, title, coverImg, originalPrice, count, addItemToCartFuncRef, decreaseItemFromCartRef } : CartItemProps){
  return(
    <article className="d-flex gap-2 border-bottom py-2">
      <img src={coverImg}
        className="rounded"
        style={ { width: "55px", height: "65px", objectFit: "scale-down" }}
        alt="tytuł_książki"
      />

      <div className="flex-grow-1">
        <div className="small fw-bold">
          {title}
        </div>

        <div className="small text-primary">
            {originalPrice.toFixed(2)}
        </div>

        <div className="d-flex align-items-center justify-content-between mt-1">
          <div className="btn-group btn-group-sm">
            <button className="btn btn-outline-secondary" onClick={() => decreaseItemFromCartRef(id)}>
              -
            </button>

            <button className="btn btn-light" disabled>
              {count}
            </button>

            <button className="btn btn-outline-secondary" onClick={() => addItemToCartFuncRef(id)}>
              +
            </button>
          </div>

          <button className="btn btn-link text-danger p-0">
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </article>
  );
}

function App() {

  let itemCartStart: {
    [key : string] : number
  } = {
    "" : 0,
  };

  const [searchFilter, changeSearchFilter] = useState("");
  const [Filter, setFilter] = useState("");
  const [cartItems, setCartItems] = useState(itemCartStart);

  const Books = [
  {
    "id": "p1378404436",
    "title": "Everything is F*cked. Gdy pozostaje tylko nadzieja",
    "coverImg": "covers/650e710a890248da92fb5052f087c13d.webp",
    "discountedPrice": 27.99,
    "originalPrice": 49.9,
    "authors": [
      "Manson Mark"
    ],
    "category": "rozwój osobisty",
    "carrier": "okładka miękka, wyd. 06.2023",
    "availableCopies": 13
  },
  {
    "id": "p1178255137",
    "title": "Subtelnie mówię F*ck! Sprzeczna z logiką metoda na szczęśliwe życie",
    "coverImg": "covers/15115250426585609.webp",
    "discountedPrice": null,
    "originalPrice": 38.29,
    "authors": [
      "Manson Mark"
    ],
    "category": "rozwój osobisty",
    "carrier": "okładka miękka, wyd. 02.2018",
    "availableCopies": 14
  },
  {
    "id": "p1279981801",
    "title": "Will",
    "coverImg": "covers/16297973660743943.webp",
    "discountedPrice": null,
    "originalPrice": 23.16,
    "authors": [
      "Smith Will",
      "Manson Mark"
    ],
    "category": "rozwój osobisty",
    "carrier": "okładka miękka, wyd. 11.2021",
    "availableCopies": 14
  },
  {
    "id": "p1640506273",
    "title": "Inżynieria AI. Tworzenie aplikacji z wykorzystaniem modeli bazowych",
    "coverImg": "covers/4f9e3be340e847dda0b12c2c395b3a9e.webp",
    "discountedPrice": 70.99,
    "originalPrice": 129.0,
    "authors": [
      "Chip Huyen"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka",
    "availableCopies": 11
  },
  {
    "id": "p1421268110",
    "title": "Python. Instrukcje dla programisty",
    "coverImg": "covers/2046ba3c827c4df191c548a319ce6632.webp",
    "discountedPrice": 69.99,
    "originalPrice": 119.0,
    "authors": [
      "Matthes Eric"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka, wyd. 11.2023",
    "availableCopies": 9
  },
  {
    "id": "p1765117370",
    "title": "Przetwarzanie danych w dużej skali. Niezawodność, skalowalność i konserwacja systemów. Wydanie II",
    "coverImg": "covers/761fb90c20df4a649afc26f7b043881c.webp",
    "discountedPrice": 78.99,
    "originalPrice": 149.0,
    "authors": [
      "Kleppmann Martin",
      "Chris Riccomini"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka",
    "availableCopies": 0
  },
  {
    "id": "p1503825990",
    "title": "Excel w tydzień. Uwolnij potęgę danych!",
    "coverImg": "covers/9ec3afcd5c35489d96780d72c4cdadea.webp",
    "discountedPrice": 25.99,
    "originalPrice": 39.9,
    "authors": [
      "Mateusz Boryga"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka, wyd. 09.2024",
    "availableCopies": 0
  },
  {
    "id": "p1500521455",
    "title": "Sztuka podstępu. Łamałem ludzi, nie hasła",
    "coverImg": "covers/b72d01bc04d34818ac1bc12982008659.webp",
    "discountedPrice": 39.99,
    "originalPrice": 59.9,
    "authors": [
      "Mitnick Kevin D.",
      "Simon William L.",
      "Wozniak Steve"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka, wyd. 03.2022",
    "availableCopies": 11
  },
  {
    "id": "p1785509719",
    "title": "Python. Nowoczesne programowanie w prostych krokach. Wydanie III",
    "coverImg": "covers/90f8c25d5e2c4e4fad31c78ab6a21b4d.webp",
    "discountedPrice": 93.99,
    "originalPrice": 139.0,
    "authors": [
      "Lubanovic Bill"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka",
    "availableCopies": 10
  },
  {
    "id": "p1734303982",
    "title": "Myślenie systemowe. Wprowadzenie",
    "coverImg": "covers/cfe37e35d5314af79d95a9d3b0d7364c.webp",
    "discountedPrice": 42.99,
    "originalPrice": 59.9,
    "authors": [
      "Meadows Donella H."
    ],
    "category": "informatyka",
    "carrier": "okładka miękka",
    "availableCopies": 6
  },
  {
    "id": "p1306423504",
    "title": "SQL w mgnieniu oka. Opanuj język zapytań w 10 minut dziennie",
    "coverImg": "covers/ac48aa83ab8f43afa611e8add5221fb2.webp",
    "discountedPrice": 38.99,
    "originalPrice": 59.0,
    "authors": [
      "Forta Ben"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka, wyd. 12.2020",
    "availableCopies": 5
  },
  {
    "id": "p1373849926",
    "title": "Sztuczna inteligencja od podstaw",
    "coverImg": "covers/0582d8ea0c67420b905e9e7252bcac0f.webp",
    "discountedPrice": 36.99,
    "originalPrice": 49.0,
    "authors": [
      "Feliks Kurp"
    ],
    "category": "informatyka",
    "carrier": "okładka miękka, wyd. 04.2023",
    "availableCopies": 9
  },
];
  function calcualteCartPrice(){
    let cartBooks = Books.filter(book => checkIfBookIsInCart(book.id));
    let sum = 0;

    for(let i = 0;i < cartBooks.length;i++){
      sum += cartBooks[i].originalPrice;
    }

    return sum;
  }

  function checkIfBookIsInCart(id : string){
    if(!isNaN(cartItems[id])){ return true; }
    else{ return false; }
  }

  function checkIfBookHasCorrectCategory(category : string){
    if(Filter == ""){
      return true;
    }
    else if(category == Filter){
      return true;
    }
    else{
      return false;
    }
  }

  function addItemToCart(id: string){
    let tmpCartItems = cartItems;

    if(!isNaN(tmpCartItems[id])){
      tmpCartItems[id] += 1;
    }
    else{
      tmpCartItems[id] = 1;
    }

    setCartItems(tmpCartItems);

    console.log(tmpCartItems);
  }

  function decreaseItemFromCart(id: string){
    let tmpCartItems = cartItems;

    tmpCartItems[id] -= 1;

    setCartItems(tmpCartItems);
  }

  return (
    <main>
      <div>
      {/* <!-- ===========================================================
                              CZĘŚĆ NAGŁÓWKOWA
      ============================================================ --> */}
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            <i className="bi bi-book-half me-2"></i>
            e-Księgarnia
          </a>

          <button className="btn btn-outline-light position-relative">
            <i className="bi bi-cart3"></i>
            <span
              id="headerCount"
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            >
              3
            </span>
          </button>
        </div>
      </nav>

      <div className="container py-4">
        <div className="row g-4">
          {/* <!-- =======================================================
                                  CZĘŚĆ GŁÓWNA
          ======================================================== --> */}
          <main className="col-lg-9">

            {/* <!-- Wyszukiwarka i filtry --> */}
            <section className="card mb-3">
              <div className="card-body">
                <div className="input-group mb-3">
                  <input
                    type="text"
                    id="searchInput"
                    className="form-control"
                    placeholder="Szukaj książki po tytule..."
                    onChange={(e) => changeSearchFilter(e.target.value)}
                  />

                  <button className="btn btn-secondary">
                    <i className="bi bi-x"></i>
                  </button>
                </div>

                {/* <!-- Lista kategorii --> */}
                <div id="categoryFilter" className="btn-group flex-wrap" role="group">
                  <button onClick={() => setFilter("")}>Wszystkie</button> 
                  <button onClick={() => setFilter("rozwój osobisty")}>Rozwój osobisty</button> 
                  <button onClick={() => setFilter("informatyka")}>Informatyka</button> 
                  <button onClick={() => setFilter("komiksy")}>Komiksy</button> 
                  <button onClick={() => setFilter("psychologia")}>Psychologia</button> 
                  <button onClick={() => setFilter("finanse")}>Finanse</button> 
                  <button onClick={() => setFilter("zarządzanie")}>Zarządzanie</button> 
                  <button onClick={() => setFilter("biznes")}>Biznes</button> 
                  <button onClick={() => setFilter("marketing")}>Marketing</button> 
                  <button onClick={() => setFilter("ekonomia")}>Ekonomia</button> 
                </div>
              </div>
            </section>

            {/* <!-- Siatka z książkami --> */}
            <section id="bookGrid" className="row g-3">
              <h2>Książki (liczba_wyświetlanych_książek)</h2>

              {/* <!-- Gdy nie znaleziono żadnej książki --> */}

              {Books
              .filter(book => checkIfBookHasCorrectCategory(book.category))
              .filter(book => book.title.includes(searchFilter))
              .map(book => <Book 
                id={book.id} 
                title={book.title} 
                coverImg={book.coverImg} 
                discountedPrice={book.discountedPrice} 
                originalPrice={book.originalPrice} 
                authors={book.authors} 
                category={book.category} 
                carrier={book.carrier} 
                availableCopies={book.availableCopies}
                addToCartFuncRef={addItemToCart}
              />)}

            </section>
          </main>

          {/* <!-- =======================================================
                                    PASEK BOCZNY
          ======================================================== --> */}
          <aside className="col-lg-3">
            <div className="card sticky-top" style={ { top: "15px" }}>

              <header className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Twój koszyk</h5>

                <button className="btn btn-link btn-sm text-secondary">
                  Wyczyść
                </button>
              </header>

              <div className="card-body">
                {/* <!-- Lista książek w koszyku --> */}
                <section id="cartItems">
                  
                  {Books
                  .filter(book => checkIfBookIsInCart(book.id))
                  .map(book  => <CartItem 
                    id={book.id} 
                    title={book.title} 
                    coverImg={book.coverImg} 
                    originalPrice={book.originalPrice} 
                    count={cartItems[book.id] } 
                    addItemToCartFuncRef = {addItemToCart}
                    decreaseItemFromCartRef = {decreaseItemFromCart}
                  />)}

                  {Object.keys(cartItems).length == 1 && <div className="text-center text-secondary py-4">
                    <i className="bi bi-cart3 fs-1"></i>
                    <p className="mb-0">Twój koszyk jest pusty!</p>
                  </div>}
                  
                </section>

                <hr />

                {/* { <!-- Podsumowanie koszyka --> } */}
                <div className="d-flex justify-content-between mb-2">
                  <span>Wartość koszyka:</span>
                  <span id="subtotalPrice">{calcualteCartPrice().toFixed(2)} zł</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Rabat:</span>
                  <span id="discountAmount">0.00 zł</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Koszty dostawy:</span>
                  <span id="shippingCost">0.00 zł</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Do zapłaty:</span>
                  <span id="totalPrice">{calcualteCartPrice().toFixed(2)} zł</span>
                </div>

                <button id="cartCheckout" className="btn btn-primary w-100">
                  Zapłać
                </button>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </div>
    </main>
  )
}

export default App