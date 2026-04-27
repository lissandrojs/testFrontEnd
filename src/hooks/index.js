import { useContext } from "react";
import { AuthContext }  from "../contexts/AuthContext";
import { LangContext }  from "../contexts/LangContext";
import { ToastContext } from "../contexts/ToastContext";

export const useAuth  = () => useContext(AuthContext);
export const useLang  = () => useContext(LangContext);
export const useToast = () => useContext(ToastContext);
