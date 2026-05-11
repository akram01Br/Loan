import { createContext } from "react";

export let LoanInputContext = createContext({
  labelTitlle: "",
  handleChange: null,
  inputValue: null,
});
