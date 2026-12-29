import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  registerApi,
  verifyOtpApi,
  loginWithPasswordApi,
  sendLoginOtpApi,
  googleAuthApi,
  getMeApi,
  logoutApi,
} from "../services/auth.api.js";
import {
  clearError,
  logoutSuccess,
  setAuthChecked,
  setError,
  setLoading,
  setUser,
} from "../state/auth.slice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, authChecked, error } = useSelector(
    (state) => state.auth,
  );

  const getErrMsg = (err) =>
    err.response?.data?.message || "Something went wrong. Please try again.";

  const checkAuth = useCallback(async () => {
    try {
      const { data } = await getMeApi();
      dispatch(setUser(data.user));
    } catch {
      dispatch(setAuthChecked(true));
    }
  }, [dispatch]);

  const register = async (payload) => {
    dispatch(setLoading(true));
    dispatch(clearError());
    try {
      const { data } = await registerApi(payload);
      dispatch(setLoading(false));
      return { success: true, data };
    } catch (err) {
      const msg = getErrMsg(err);
      dispatch(setError(msg));
      return { success: false, message: msg };
    }
  };

  const verifyOtp = async (payload) => {
    dispatch(setLoading(true));
    dispatch(clearError());
    try {
      const { data } = await verifyOtpApi(payload);
      dispatch(setUser(data.user));
      return { success: true, data };
    } catch (err) {
      const msg = getErrMsg(err);
      dispatch(setError(msg));
      return { success: false, message: msg };
    }
  };

  const loginWithPassword = async (payload) => {
    dispatch(setLoading(true));
    dispatch(clearError());
    try {
      const { data } = await loginWithPasswordApi(payload);
      dispatch(setUser(data.user));
      return { success: true, data };
    } catch (err) {
      const msg = getErrMsg(err);
      dispatch(setError(msg));
      return { success: false, message: msg };
    }
  };

  const sendLoginOtp = async (email) => {
    dispatch(setLoading(true));
    dispatch(clearError());
    try {
      const { data } = await sendLoginOtpApi({ email });
      dispatch(setLoading(false));
      return { success: true, data };
    } catch (err) {
      const msg = getErrMsg(err);
      dispatch(setError(msg));
      return { success: false, message: msg };
    }
  };

  const loginWithGoogle = async (idToken) => {
    dispatch(setLoading(true));
    dispatch(clearError());
    try {
      const { data } = await googleAuthApi(idToken);
      dispatch(setUser(data.user));
      return { success: true, data };
    } catch (err) {
      const msg = getErrMsg(err);
      dispatch(setError(msg));
      return { success: false, message: msg };
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      dispatch(logoutSuccess());
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    authChecked,
    error,
    checkAuth,
    register,
    verifyOtp,
    loginWithPassword,
    sendLoginOtp,
    loginWithGoogle,
    logout,
    resetError: () => dispatch(clearError()),
  };
};
