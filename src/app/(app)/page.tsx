import { DesktopLayout } from "@/components/subscriptions/desktop-layout";
import { MobileLayout } from "@/components/subscriptions/mobile-layout";
import { SubscriptionsProvider } from "@/components/subscriptions/store";
import { getSubscriptionsPageData } from "@/lib/data/subscriptions";

export default async function SubscriptionsPage() {
  const data = await getSubscriptionsPageData();

  return (
    <SubscriptionsProvider data={data}>
      <DesktopLayout data={data} />
      <MobileLayout />
    </SubscriptionsProvider>
  );
}
