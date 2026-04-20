import { useState, useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from "@capacitor/app";
import { useAuth } from "./context/AuthContext";
import { LoginScreen } from "./screens/LoginScreen";
import { AdminDashboard } from "./screens/AdminDashboard";
import { DataAwalForm } from "./screens/DataAwalForm";
import { DataKonsumen } from "./screens/DataKonsumen";
import { Pembukuan } from "./screens/Pembukuan";
import { DetailNasabah } from "./screens/DetailNasabah";
import { DashboardKonsumen } from "./screens/DashboardKonsumen";

export default function App() {
  const { email, role } = useAuth();
  const [screenStack, setScreenStack] = useState<string[]>(["DASHBOARD"]);
  const currentScreen = screenStack[screenStack.length - 1];

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      const listener = CapacitorApp.addListener('backButton', () => {
        setScreenStack(prev => {
          if (prev.length > 1) {
            return prev.slice(0, -1);
          } else {
            CapacitorApp.exitApp();
            return prev;
          }
        });
      });
      return () => { listener.then(l => l.remove()); };
    }
  }, []);

  const navigate = (screen: string) => {
    setScreenStack(prev => {
      if (prev[prev.length - 1] === screen) return prev;
      return [...prev, screen];
    });
  };

  const navigateReplace = (screen: string) => {
    setScreenStack(prev => {
      const newStack = [...prev];
      newStack[newStack.length - 1] = screen;
      return newStack;
    });
  };

  const goBack = (fallbackScreen: string) => {
    setScreenStack(prev => {
      if (prev.length > 1) return prev.slice(0, -1);
      return [fallbackScreen];
    });
  };

  if (!email) return <LoginScreen />;

  const isAdmin = role === "admin" || email === "ghaziyaiwadani@gmail.com";

  return (
    <div className="fixed inset-0 w-full h-full bg-slate-50 overflow-hidden">
      {isAdmin ? (
        <div className="h-full w-full">
          {currentScreen === "DASHBOARD" && <AdminDashboard onNavigate={navigate} />}
          {currentScreen === "DATA_AWAL" && <DataAwalForm onBack={() => goBack("DASHBOARD")} onNavigate={navigateReplace} />}
          {currentScreen === "DATA_KONSUMEN" && (
            <DataKonsumen onBack={() => goBack("DASHBOARD")} onNavigate={navigate} />
          )}
          {currentScreen === "PEMBUKUAN" && <Pembukuan onBack={() => goBack("DASHBOARD")} />}
          {currentScreen === "DETAIL_NASABAH" && (
            <DetailNasabah onBack={() => goBack("DATA_KONSUMEN")} />
          )}
        </div>
      ) : (
        <DashboardKonsumen />
      )}
    </div>
  );
}