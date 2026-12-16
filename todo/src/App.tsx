import { useState, useEffect } from "react";



interface ZadaniaLista {
  nazwazad: string;
  czyzrob: boolean;
}



function App(){
const [zadania, setTasks] = useState<ZadaniaLista[]>(() =>{
  const zapisaneZadania = localStorage.getItem("zadania");
  if (zapisaneZadania != null){
    return JSON.parse(zapisaneZadania); //przeciwienstwo stringify
  }
  return[
    { nazwazad: "mega trudne 80 zadań", czyzrob: false },
    { nazwazad: "pies sam się nie wyprowadzi", czyzrob: false }
  ];
});
  
  const [filtr, setFiltr] = useState("wszystkie");
  const [sortowanie, setSortowanie] = useState("oryginalny");
  const Nieskonczone = zadania.filter((zadanie) => !zadanie.czyzrob).length;
  
  const [edytowaneZadanie, setEdytowaneZadanie] = useState("");
  const [nowaNazwa, setNowaNazwa] = useState("");
  const [noweZadanie, setNoweZadanie] = useState("");
  const [szukaj, setSzukaj] = useState("");
  const [ostatniaAktualizacja, setOstatniaAktualizacja] = useState("");
  
  
  
  
  useEffect(() => {
    document.title = `Lista zadań (jeszcze ${Nieskonczone})`;
  }, [Nieskonczone]);



  useEffect(() => {
    setOstatniaAktualizacja(new Date().toLocaleString()); //zamienia na czytelny tekst
  }, [zadania]);


  useEffect(() => {
    localStorage.setItem("zadania", JSON.stringify(zadania)); //stringify zamienia tablice na tekst
  }, [zadania]); //setItem to zapis




  const filtrujZadania = zadania.filter((zadanie) => {
    if (filtr == "zrobione"){
      return zadanie.czyzrob;
    }
    if (filtr == "do zrobienia"){
      return !zadanie.czyzrob;
    }
    return true;
  })


  const sortujZadania = [...filtrujZadania].sort((a, b) => {
    if (sortowanie == "alfabetycznie"){
      return a.nazwazad.localeCompare(b.nazwazad);
    }
    if (sortowanie == "stan"){
      return Number(a.czyzrob) - Number(b.czyzrob);
    }
    return 0;
  });
  
  const zmienStatusZadania = (nazwazad: string) => {
    setTasks((poprzednie) =>  //poprzednie to stan przed zmiana
      poprzednie.map((zadanie) => 
        zadanie.nazwazad == nazwazad ? {...zadanie, czyzrob: !zadanie.czyzrob } : zadanie
      )
    )
  }

  const dodajZadanie = () => {
    if (noweZadanie.trim() == ""){
      return
    }

      setTasks((poprzednie) => [...poprzednie, { nazwazad: noweZadanie, czyzrob: false }]);
      setNoweZadanie("");
  }

  const usunZadanie = (nazwazad: string) => {
    setTasks((poprzednie) => poprzednie.filter((zadanie) => zadanie.nazwazad !== nazwazad));
  }
  
  const usunWykonane = () => {
    setTasks((poprzednie) => poprzednie.filter((zadanie) => !zadanie.czyzrob));
  }

  const wyszukaneZadania = sortujZadania.filter((zadanie) => 
  zadanie.nazwazad.toLocaleLowerCase().includes(szukaj.toLowerCase()));

  const edytujZadanie = (staraNazwa: string) => {
    if(nowaNazwa.trim() == ""){
      return
    }
    setTasks((poprzednie) => 
      poprzednie.map((zadanie) => 
        zadanie.nazwazad == staraNazwa ? {...zadanie, nazwazad: nowaNazwa} : zadanie
      )
    )
    setEdytowaneZadanie("");
    setNowaNazwa("");
  }
  


  return(
    <div>
      <p>Niezrobione zadania: {Nieskonczone}</p>
      <p>Ostatnia akcja: {ostatniaAktualizacja}</p>
      <button onClick={() => setFiltr("wszystkie")}>Wszystkie</button>
      <button onClick={() => setFiltr("zrobione")}>Zrobione</button>
      <button onClick={() => setFiltr("do zrobienia")}>Do zrobienia</button>
      <br></br>
      <button onClick={() => setSortowanie("oryginalny")}>Oryginalny</button>
      <button onClick={() => setSortowanie("alfabetycznie")}>Alfabetycznie</button>
      <button onClick={() => setSortowanie("stan")}>Według stanu</button>
      <br></br>
      <button onClick={usunWykonane}>Usuń wykonane</button>
      <br></br>
      <input
      type="text"
      placeholder="Szukaj zadania"
      value={szukaj}
      onChange={(e) => setSzukaj(e.target.value)}
      
      ></input>

      <br></br>
      <input 
      type="text"
      value={noweZadanie}
      onChange={(e) => setNoweZadanie(e.target.value)}
      placeholder="Dodaj nowe zadanie"/>
      <button onClick={dodajZadanie}>Dodaj zadanie</button>

      {wyszukaneZadania.length == 0 ? (
        <p>Nie znaleziono zadań</p>
      ) : ( 
        wyszukaneZadania.map((zadanie) => (
        <div key={zadanie.nazwazad}>
          <input
            type="checkbox"
            checked={zadanie.czyzrob}
            onChange={() => zmienStatusZadania(zadanie.nazwazad)}/>
            {zadanie.nazwazad}
            <button onClick={() => {
              setEdytowaneZadanie(zadanie.nazwazad);
              setNowaNazwa(zadanie.nazwazad)}}>Edytuj</button>
            {edytowaneZadanie == zadanie.nazwazad && (
              <div>
                <input 
                type="text"
                value={nowaNazwa}
                onChange={(e) => setNowaNazwa(e.target.value)}
                placeholder="Nowa nazwa zadania"/>
                <button onClick={() => edytujZadanie(zadanie.nazwazad)}>Zapisz</button>
                <button onClick={() => setEdytowaneZadanie("")}>Anuluj</button>
              </div>
            )}
            <button onClick={() => usunZadanie(zadanie.nazwazad)}>Usuń</button>
        </div>
      )))}
    </div>
  )





    








}

export default App;