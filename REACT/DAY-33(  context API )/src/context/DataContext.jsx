import { createContext, useContext, useState } from "react";
// basically yeh stages main kaam karta hai 
// 1. create karo context ko with the help of createContext function
// 2.  provide karo createContext ko  with the help of provider aur jo isme value attribue hai usme hum data pass karenge
// 3. use karo context ko with the help useContext hook


// yeh create karega
const myCreateContext = createContext();


// yeh provide karega aur iska children <App/> hai aur value main data hai aur setcount function hai jo data ko update karega aur iska hum as a component use karenge aur isse hum data ko har jagah use karenge
const ContextProvider = ({ children }) => {
    const [count, setcount] = useState(0)
    const value = { count, setcount }
    return (
        < myCreateContext.Provider value={value} >
            {children}
        </myCreateContext.Provider >
    )
};
// aur isse har jagah hum data ko use karenge iss custom hook ke help se 
const UseMyContexts = () => {
    return useContext(myCreateContext);
};
export { UseMyContexts, ContextProvider };
