
import {
  Wallet,
  Globe,
  FileText,
  ShoppingCart,
  Users,
  MousePointerClick,
  Package,
  type LucideIcon,
} from "lucide-react";

interface DashboardStat {
  id: number;
  title: string;
  value: string;
  percentage: number;
  trend: "up" | "down";
  icon: LucideIcon;
}

export const dashboardStats: DashboardStat[] = [
  {
    id: 1,
    title: "Today's Money",
    value: "$53,000",
    percentage: 55,
    trend: "up",
    icon: Wallet,
  },
  {
    id: 2,
    title: "Today's Users",
    value: "2,300",
    percentage: 5,
    trend: "up",
    icon: Globe,
  },
  {
    id: 3,
    title: "New Clients",
    value: "+3,052",
    percentage: 14,
    trend: "down",
    icon: FileText,
  },
  {
    id: 4,
    title: "Total Sales",
    value: "$173,000",
    percentage: 8,
    trend: "up",
    icon: ShoppingCart,
  },
];

interface ActiveUserStat {
  id: number;
  title: string;
  value: string;
  progress: number;
  icon: LucideIcon;
}


export const activeUserStats: ActiveUserStat[] = [
  {
    id: 1,
    title: "Users",
    value: "32,984",
    progress: 70,
    icon: Users,
  },
  {
    id: 2,
    title: "Clicks",
    value: "2.42M",
    progress: 85,
    icon: MousePointerClick,
  },
  {
    id: 3,
    title: "Sales",
    value: "2,400$",
    progress: 50,
    icon: ShoppingCart,
  },
  {
    id: 4,
    title: "Items",
    value: "320",
    progress: 75,
    icon: Package,
  },
];