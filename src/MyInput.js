import { useContext } from "react";
import { LoanInputContext } from "./contexts/LoanFormInputContext";
import { UserContext } from "./contexts/UserContext";
export default function MyInput (){
const inputContext = useContext(LoanInputContext);
const userData = useContext(UserContext)
console.log ("the context from my input");
console.log(inputContext)    
return (
    <>
       <div>
        <div></div>
      <label>{userData.name} {inputContext.labelTitlle}</label>
      <input
        value={inputContext.value}
        onChange={(event) => {
         inputContext. handleChange(event.target.value)
        }}
      />
              
</div>
    </>
);
}