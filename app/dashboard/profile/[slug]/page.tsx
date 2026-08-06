
import Conversations from "@/components/Dashboard/profile/Conversations";
import ProfileInfo from "@/components/Dashboard/profile/ProfileInfo";
import Projects from "@/components/Dashboard/profile/Projects";
import Settings from "@/components/Dashboard/profile/Settings";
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