import { AppShell } from "@/components/app-shell/app-shell";
import { getAppShellData } from "@/lib/data/app-shell";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const shell = await getAppShellData();
  return <AppShell shell={shell}>{children}</AppShell>;
}
