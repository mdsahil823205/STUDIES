import { createSlice } from "@reduxjs/toolkit";
import {
  DeleteEmployee,
  getEmployee,
  postEmployee,
  updateEmployee,
} from "../../thunk/employee.thunk";
const initialState = {
  employees: [],
  loading: false,
  error: null,
};
const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getEmployeee
    builder.addCase(getEmployee.pending, (state) => {
      ((state.loading = true), (state.error = null));
    });
    builder.addCase(getEmployee.fulfilled, (state, action) => {
      ((state.loading = false), (state.employees = action.payload));
    });
    builder.addCase(getEmployee.rejected, (state, action) => {
      ((state.loading = false), (state.error = action.payload));
    });

    //------------------------------------------------------------------------
    // postEmployeee
    builder.addCase(postEmployee.pending, (state) => {
      ((state.loading = true), (state.error = null));
    });
    builder.addCase(postEmployee.fulfilled, (state, action) => {
      ((state.loading = false),
        // state.employees.push(action.payload);
        (state.employees = [...state.employees, action.payload]));
    });
    builder.addCase(postEmployee.rejected, (state, action) => {
      ((state.loading = false), (state.error = action.payload));
    });

    //------------------------------------------------------------------------
    // deleteEmployeee
    builder.addCase(DeleteEmployee.pending, (state) => {
      ((state.loading = true), (state.error = null));
    });
    builder.addCase(DeleteEmployee.fulfilled, (state, action) => {
      ((state.loading = false),
        (state.employees = state.employees.filter(
          (employee) => employee.id !== action.payload.id,
        )));
    });
    builder.addCase(DeleteEmployee.rejected, (state, action) => {
      ((state.loading = false), (state.error = action.payload));
    });

    //------------------------------------------------------------------------
    // updateEmployee
    builder.addCase(updateEmployee.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateEmployee.fulfilled, (state, action) => {
      state.loading = false;
      state.employees = state.employees.map((employee) =>
        employee.id === action.payload.id ? action.payload : employee
      );
    });
    builder.addCase(updateEmployee.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },


});

export default employeeSlice.reducer;
