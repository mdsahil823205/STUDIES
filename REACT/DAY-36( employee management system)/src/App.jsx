import React, { useEffect } from "react";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Employee from "./components/employee/Employee";
import { useDispatch, useSelector } from "react-redux";
import AddPopup from "./components/popup/AddPopup";
import DeletePopup from "./components/popup/DeletePopup";
import { getEmployee } from "./redux/thunk/employee.thunk";
const App = () => {
  const dispatch = useDispatch();
  const { employeePopup, deletePopup } = useSelector((state) => state.popup);
  const { loading } = useSelector((state) => state.employeeReducer);
  console.log(loading);

  useEffect(() => {
    dispatch(getEmployee());
  }, []);

  if (loading) return <h1 className="text-center mt-10">loading...</h1>;
  return (
    <div className="min-h-screen flex flex-col w-full">
      <Navbar />
      {employeePopup && <AddPopup />}
      <div className="flex-1">
        <Employee />
        {deletePopup && <DeletePopup />}
      </div>
      <Footer />
    </div>
  );
};

export default App;
