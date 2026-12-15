import { useState } from "react";



interface ZadaniaLista {
  nazwazad: string;
  czyzrob: boolean;
}



function App(){
const [zadania, setTasks] = useState<ZadaniaLista[]>([
  {nazwazad: "mega trudne 80 zadań", czyzrob: false },
  {nazwazad: "pies sam się nie wyprowadzi", czyzrob: false}
]);
  const [filtr, setFiltr] = useState("wszystkie");
  const [sortowanie, setSortowanie] = useState("oryginalny");
  const Nieskonczone = zadania.filter((zadanie) => !zadanie.czyzrob).length;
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
  const [noweZadanie, setNoweZadanie] = useState("");



  const zmienStatusZadania = (nazwazad: string) => {
    setTasks((poprzednie) => 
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
    };
  


  return(
    <div>
      <p>Niezrobione zadania: {Nieskonczone}</p>
      <button onClick={() => setFiltr("wszystkie")}>Wszystkie</button>
      <button onClick={() => setFiltr("zrobione")}>Zrobione</button>
      <button onClick={() => setFiltr("do zrobienia")}>Do zrobienia</button>
      <br></br>
      <button onClick={() => setSortowanie("oryginalny")}>Oryginalny</button>
      <button onClick={() => setSortowanie("alfabetycznie")}>Alfabetycznie</button>
      <button onClick={() => setSortowanie("stan")}>Według stanu</button>

      <br></br>
      <input 
      type="text"
      value={noweZadanie}
      onChange={(e) => setNoweZadanie(e.target.value)}
      placeholder="Dodaj nowe zadanie"/>
      <button onClick={dodajZadanie}>Dodaj zadanie</button>

      {sortujZadania.map((zadanie) => (
        <div key={zadanie.nazwazad}>
          <input
            type="checkbox"
            checked={zadanie.czyzrob}
            onChange={() => zmienStatusZadania(zadanie.nazwazad)}
            />
            {zadanie.nazwazad}
        </div>
      ))}
    </div>
  )





    








}

export default App;