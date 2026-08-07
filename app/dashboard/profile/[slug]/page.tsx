
import Conversations from "@/app/dashboard/profile/_tabs/Conversations";
import ProfileInfo from "@/app/dashboard/profile/_tabs/ProfileInfo";
import Projects from "@/app/dashboard/profile/_tabs/Projects";
import Settings from "@/app/dashboard/profile/_tabs/Settings";
import { notFound } from "next/navigation";

const pages = {
  
  settings: Settings,
  converstion:Conversations,
  projects:Projects,
  profile:ProfileInfo,
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const Component = pages[slug as keyof typeof pages];

  if (!Component) {
    notFound();
  }

  return <Component />;
}