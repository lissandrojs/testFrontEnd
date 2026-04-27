import { useAuth }         from "./hooks";
import { AuthProvider }    from "./contexts/AuthContext";
import { LangProvider }    from "./contexts/LangContext";
import { ToastProvider }   from "./contexts/ToastContext";
import { GlobalStyles }    from "./components/GlobalStyles";
import { LoginScreen }     from "./screens/LoginScreen";
import { MainScreen }      from "./screens/MainScreen";

function AppRouter() {
  const { user } = useAuth();
  return user ? <MainScreen /> : <LoginScreen />;
}

export default function App() {
  return (
    <LangProvider>
      <AuthProvider>
        <ToastProvider>
          <GlobalStyles />
          <AppRouter />
        </ToastProvider>
      </AuthProvider>
    </LangProvider>
  );
}
