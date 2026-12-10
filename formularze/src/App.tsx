import React, { useState } from 'react'
import './App.css'

interface FormProps{
  Name : string;
  Race : string;
  Class: string;
  Level : number;
  Lore : string;
  isPublic : boolean;
}

function App() {

  const [currentFormData, setCurrentFormData] = useState({
    Name : "",
    Race : "",
    Class: "",
    Level: 0,
    Lore: "",
    isPublic: true
  });

  const [errors, setErrors] = useState([
    "Name is too long / short", 
    "Race not selected", 
    "Class not selected", 
    "Current level is too low / high / not given"
  ]);

  const [characters, setCharacters] = useState([
    {
      Name : "",
      Race : "",
      Class: "",
      Level: 0,
      Lore: "",
      isPublic: true
    }
  ]);

  function ChangeData(event : React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>, isCheckbox : boolean){
    let {name, value} = event.target;

    if(isCheckbox){
      let checkValue = event.target.checked;
      console.log(checkValue);

      setCurrentFormData(prev => ({
        ...prev,
        [name]: checkValue
      }));
    }
    else{
      setCurrentFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  }

  function ValidateFormData(){
    let validationErrors = [];

    if(currentFormData.Name.length < 3 || currentFormData.Name.length > 20){
      validationErrors.push("Name is too long / short");
    }

    if(currentFormData.Race.length == 0){
      validationErrors.push("Race not selected");
    }

    if(currentFormData.Class.length == 0){
      validationErrors.push("Class not selected");
    }

    if(currentFormData.Level > 100 || currentFormData.Level < 1 || isNaN(currentFormData.Level)){
      validationErrors.push("Current level is too low / high / not given");
    }

    if(currentFormData.Lore.length > 200){
      validationErrors.push("Lore too long");
    }
    
    setErrors(validationErrors);
  }

  function SendFormData(event : React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    if(errors.length == 0){
      let tmpCharacets = characters;

      tmpCharacets.push(currentFormData);

      setCharacters(tmpCharacets);
      console.log(characters);
    }
    else{
      console.log("Fix the errors first");
    }    
  }

  return (
    <main>
      <form onSubmit={SendFormData}>
        
        <label htmlFor='Name'>Name: </label>
        <input type='text' id='Name' name='Name' value={currentFormData.Name} onChange={e => { ChangeData(e, false); ValidateFormData(); } } /> <br/>

        <label htmlFor='Race'>Race: </label>
        <select id='Race' name='Race' value={currentFormData.Race} onChange={e => { ChangeData(e, false); ValidateFormData(); } } >
          <option value="">Select</option>
          <option value="elf">Elf</option>
          <option value="dwarf">Dwarf</option>
          <option value="human">Human</option>
          <option value="orc">Orc</option>
          <option value="chaos daemon">Chaos Daemon</option>
        </select> <br/>

        <label htmlFor='Class'>Class:</label>
        <select id='Class' name='Class' value={currentFormData.Class} onChange={e => { ChangeData(e, false); ValidateFormData(); } }>
          <option value="" selected>Select</option>
          <option value="Witch hunter">Witch hunter</option>
          <option value="Chosen of Nurgle">Chosen of Nurgle</option>
          <option value="Bright wizard">Bright wizard</option>
          <option value="Warrior priest of Sigmar">Warrior priest of Sigmar</option>
        </select> <br/>

        <label htmlFor='Level'>Level: </label>
        <input type='number' name='Level' id='Level' value={currentFormData.Level} onChange={e => { ChangeData(e, false); ValidateFormData(); } }/> <br/>

        <label htmlFor='Lore'>Lore: </label>
        <textarea id='Lore' name='Lore' value={currentFormData.Lore} onChange={e => { ChangeData(e, false); ValidateFormData(); } } ></textarea> <br/>

        <label htmlFor='Public'>Is character public?: </label>
        <input type='checkbox' id='Public' name='Public' checked={currentFormData.isPublic} onChange={e => { ChangeData(e, true); ValidateFormData(); } } /> <br/>
        
        <input type='submit' value="Submit character"/>
      </form>

      <p id='error-space'>
        {errors.map(error => <>{error} <br/> </>)}
      </p>
    </main>
  )
}

export default App
