import { createContext, useState } from "react";
import { I18N } from "../constants/i18n";

export const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem("nexus_lang") || "pt");

  const setLang = (l) => { setLangState(l); localStorage.setItem("nexus_lang", l); };

  return (
    <LangContext.Provider value={{ lang, setLang, t: I18N[lang] }}>
      {children}
    </LangContext.Provider>
  );
}
