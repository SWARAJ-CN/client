import General from "./General";
import Profile from "./Profile";
import Security from "./Security";


const components = {
  general: General,
  profile: Profile,
  security: Security,
};

export default function TabRenderer({ tab }: { tab: string }) {
  const Component =
    components[tab as keyof typeof components] || General;

  return <Component />;
}