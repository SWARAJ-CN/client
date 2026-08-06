import type { StaticImageData } from "next/image";
import dummy from './author2.png'
interface OrderItem {
  id: number;
  title: string;
  date: string;
  icon: StaticImageData; 
}

export const ordersData: OrderItem[] = [
  {
    id: 1,
    title: "$2400, Design changes",
    date: "22 DEC 7:20 PM",
    icon: dummy,
  },
  {
    id: 2,
    title: "New order #4219423",
    date: "21 DEC 11:21 PM",
    icon: dummy,
  },
  {
    id: 3,
    title: "Server Payments for April",
    date: "21 DEC 9:28 PM",
    icon: dummy,
  },
  {
    id: 4,
    title: "New card added for order #3210145",
    date: "20 DEC 3:52 PM",
    icon: dummy,
  },
  {
    id: 5,
    title: "Unlock packages for Development",
    date: "19 DEC 11:35 PM",
    icon: dummy,
  },
  {
    id: 6,
    title: "New order #9851258",
    date: "18 DEC 4:41 PM",
    icon:dummy,
  },
];