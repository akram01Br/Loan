import "./FormStyles.css";
import Modal from "./Modal";
import { useState } from "react";
import MyComponent from "./MyComponent";
import { LoanInputContext } from "./contexts/LoanFormInputContext";
import { useContext } from "react";
import { UserContext } from "./contexts/UserContext";

export default function LoanForm() {
  const userData = useContext(UserContext);
  const [errorMessage, setErrorMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const initialName = userData.name;
  const [loanInputs, setLoanInputs] = useState({
    name: initialName,
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salatyRange: "",
  });

  function handleFormSubmit(event) {
    event.preventDefault();
    setErrorMessage(null);
    const { age, phoneNumber } = loanInputs;
    if (age < 18 || age > 100) {
      console.log("age");
      setErrorMessage("the age is not allowed");
    } else if (phoneNumber.length < 8 || phoneNumber.length > 10) {
      setErrorMessage("phone number is incorrect");
    }
    setShowModal(true);
  }
  const btnIsDisabled =
    loanInputs.name == "" ||
    loanInputs.age == "" ||
    loanInputs.phoneNumber == "";
  function handelDivClick() {
    if (showModal) {
      setShowModal(false);
    }
  }
  function handlePhoneNumberInputChange(value) {
    setLoanInputs({ ...loanInputs, phoneNumber: value });
  }
  function handleNameInputChange(value) {
    setLoanInputs({ ...loanInputs, name: value });
  }
  function handleAgeInputChange(value) {
    setLoanInputs({ ...loanInputs, age: value });
  }
  return (
    <div
      onClick={handelDivClick}
      className="flex"
      style={{ flexDirection: "column" }}
    >
      <h1 style={{color:"white"}}>Hello {userData.name}</h1>
      <form id="loan-form" className="flex" style={{ flexDirection: "column" }}>
        <h1> Requesting a loan</h1>
        <hr></hr>
        {/* <label> Name:</label>
        <input
          value={loanInputs.name}
          onChange={(event) => {
            setLoanInputs({ ...loanInputs, name: event.target.value });
          }}
        /> */}
        <LoanInputContext.Provider
          value={{
            value: loanInputs.name,
            handleChange: handleNameInputChange,
            labelTitlle:"name",
          }}
        >
          <MyComponent />
        </LoanInputContext.Provider>
        
         <LoanInputContext.Provider
          value={{
            value: loanInputs.phoneNumber,
            handleChange: handlePhoneNumberInputChange,
            labelTitlle:"phone number",
          }}
        >
          <MyComponent />
        </LoanInputContext.Provider>

         <LoanInputContext.Provider
          value={{
            value: loanInputs.age,
            handleChange: handleAgeInputChange,
            labelTitlle:"age",
          }}
        >
          <MyComponent />
        </LoanInputContext.Provider>
        {/* <label> Phone Number ::</label>
        <input
          value={loanInputs.phoneNumber}
          onChange={(event) => {
            setLoanInputs({ ...loanInputs, phoneNumber: event.target.value });
          }}
        /> */}

        {/* <label>age :</label>
        <input
          value={loanInputs.age}
          onChange={(event) => {
            setLoanInputs({ ...loanInputs, age: event.target.value });
          }}
        /> */}

        <label style={{ marginTop: "30px" }}> Are you an employee?</label>
        <input
          type="checkbox"
          checked={loanInputs.isEmployee}
          onChange={(event) => {
            setLoanInputs({ ...loanInputs, isEmployee: event.target.checked });
          }}
        />

        <label>Salary:</label>
        <select
          value={loanInputs.salatyRange}
          onChange={(event) => {
            setLoanInputs({ ...loanInputs, salatyRange: event.target.value });
          }}
        >
          <option>less than 500$</option>
          <option>between 500$ and 2000$</option>
          <option>above 2000$</option>
        </select>
        <button
          className={btnIsDisabled ? "disabled" : ""}
          onClick={handleFormSubmit}
          disabled={btnIsDisabled}
          id="submit-loan-btn"
        >
          submit
        </button>
      </form>
      <Modal errorMessage={errorMessage} isVisible={showModal} />
    </div>
  );
}
