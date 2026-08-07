"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";



const SettingsContext = createContext<any>(null);

export function SettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [formData, setFormData] = useState({
    general: {},
    profile: {},
    security: {},
  });

  return (
    <SettingsContext.Provider
      value={{
        formData,
        setFormData,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () =>
  useContext(SettingsContext);