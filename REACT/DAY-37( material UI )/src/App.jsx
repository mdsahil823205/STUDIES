import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Card from "./components/Card/Card";
import DisableElevation from "./components/Button/Button";
import styled from "@emotion/styled";
import { Button } from "@mui/material";
const MyButton = styled(Button)({
  backgroundColor: "red",
  color: "white",
})
const App = () => {
  return (
    <div>
      <Navbar name="sahil" />
      <div className="m-5">
        <Card />
      </div>
      <DisableElevation />
      <MyButton>hell</MyButton>
    </div>
  );
};

export default App;
