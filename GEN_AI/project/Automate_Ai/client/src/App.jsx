import React, { useEffect } from "react";
import RegisterPage from "./features/authentication/pages/RegisterPage";
import { useAuth } from "./features/authentication/hooks/useAuth.js";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/route.jsx";
const App = () => {
  const { checkAuth } = useAuth();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <RouterProvider router={router} />;
};

export default App;
