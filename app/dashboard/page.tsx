
import Dashboard from "@/components/Dashboard/common/dashboard/Dashboard";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: LayoutProps) => {
 
  return (
    <>
      <Dashboard/>
    </>
  );
};

export default DashboardLayout;
