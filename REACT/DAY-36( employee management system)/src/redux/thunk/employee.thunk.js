import { data } from "react-router-dom";
import api from "../../api/axiosInstace.js";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";

// get employee thunk
export const getEmployee = createAsyncThunk(
    "employee/getEmployee",
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get("/employees");
            console.log(data);
            return data;
        } catch (err) {
            rejectWithValue("fetch hone mein dikkhat aaya hai ");
        }
    },
);
// post employee thunk
export const postEmployee = createAsyncThunk(
    "employee/postEmployee",
    async (employeeDetails, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/employees", employeeDetails);
            console.log(data);
            useDispatch(getEmployee());
            return data;
        } catch (err) {
            rejectWithValue("data post hone mein dikkhat aaya hai ");
        }
    },
);




// delete employee thunk
export const DeleteEmployee = createAsyncThunk(
    "employee/DeleteEmployee",
    async (employeeId, { rejectWithValue }) => {
        try {
            const { data } = await api.delete(`/employees/${employeeId}`);
            return data;
        } catch (err) {
            rejectWithValue("delete hone main hone mein dikkhat aaya hai ");
        }
    },
);

// update employee thunk
export const updateEmployee = createAsyncThunk(
    "employee/updateEmployee",
    async (updateDetails, { rejectWithValue }) => {
        try {
            const { data } = await api.put(
                `/employees/${updateDetails.id}`,
                updateDetails
            );
            return data;
        } catch (err) {
            return rejectWithValue("update hone mein dikkhat aaya hai");
        }
    }
);