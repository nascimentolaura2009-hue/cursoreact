import { useState } from "react";


const Hooks = () => {
 let idade = 30;
 const [novaIdade, setNovaIdade] = useState(40);

const changeAge = () => {
    idade = 31;
 };

 const changeNewAge = () => {
   setNovaIdade (45);
 }
 
    return (
    <div>
     <p>idade: {idade}</p>
     <button onClick={changeAge}>mudar idade</button>
     <p>idade: {novaIdade}</p>
      <button onClick={changeNewAge}>mudar nova idade</button>
    </div>
    );
};

export default Hooks;