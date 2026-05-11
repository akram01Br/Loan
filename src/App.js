import logo from "./logo.svg";
import "./App.css";
import LoanForm from "./LoanForm";
import {  UserContext  } from "./contexts/UserContext";
function App() {
  const title = "Loan Project"
  return (
    <UserContext.Provider  value={
      {
        userName: "akram",
        email: "akram@",
        name:'akram'
      }
    }>
    <div className="App" style={{ marginTop: "250px" }}>
      <LoanForm />
    </div>
    </UserContext.Provider>
  );
}

export default App;
