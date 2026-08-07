import { SettingsProvider } from "./_context/SettingsContext";
import SettingsTabs from "./[tab]/SettingsTabs";


export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SettingsProvider>
      <div>
        <SettingsTabs />
        <div className="mt-6">{children}</div>
      </div>
    </SettingsProvider>
  );
}