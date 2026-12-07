import { configureStore } from '@reduxjs/toolkit'
import popupReducer from "../features/popup/popup.slice";
import employeeReducer from "../features/employees/employees.slice"
export const store = configureStore({
    reducer: {
        popup: popupReducer,
        employeeReducer

    }
})