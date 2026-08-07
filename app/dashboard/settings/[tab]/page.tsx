import TabRenderer from "../_components/TabRenderer";

export default async function Page({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  const { tab } = await params;

  return <TabRenderer tab={tab} />;
}