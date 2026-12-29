import React from 'react'
import { GoogleLogin } from "@react-oauth/google"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
const GoogleAuthButton = () => {
  const { loginWithGoogle } = useAuth()
  const navigate = useNavigate();

  const handleSuccess = async (credentialResponse) => {
    const idToken = credentialResponse?.credential;
    if (!idToken) return;

    const result = await loginWithGoogle(idToken);
    if (result.success) {
      navigate("/dashboard", { replace: true });
    }
  }

  return (
    <div>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => console.error("Google login failed")}
        theme="outline"
        useOneTap
        auto_select
        size="large"
        width="320" />
    </div>
  )
}

export default GoogleAuthButton