import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Slidebar } from "./component/Slidebar";
import { Navbar } from "./component/Navbar";
import { Form } from "./component/Form";
import { Card } from "./component/card";
import { useState } from "react";

function App() {
  const [slected, setselected] = useState("create");
  return (
    <>
      <Navbar></Navbar>
      <Slidebar></Slidebar>
      {slected === "home" ? <Form></Form> : <Card></Card>}
    </>
  );
}

export default App;
