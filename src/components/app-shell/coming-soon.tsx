import Link from "next/link";
import type { Icon } from "@tabler/icons-react";

type ComingSoonProps = {
  title: string;
  icon: Icon;
  heading: string;
  description: string;
};

/** Placeholder for a tab that isn't built yet. */
export function ComingSoon({ title, icon: TabIcon, heading, description }: ComingSoonProps) {
  return (
    <main className="px-5 pb-10 pt-5 lg:px-12 lg:pb-16 lg:pt-6">
      <div className="max-w-[760px]">
        <div className="lg:flex lg:h-16 lg:items-end lg:pb-3">
          <h1 className="font-serif text-[30px] font-medium leading-none tracking-[-0.015em] lg:text-[34px]">
            {title}
          </h1>
        </div>

        <section className="mt-5 flex flex-col items-center rounded-[10px] border border-ink/12 bg-white/60 px-6 py-12 text-center lg:mt-3 lg:py-16">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber/25 text-amber-deep">
            <TabIcon size={22} />
          </span>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.08em] text-amber-deep">Coming soon</p>
          <h2 className="mt-2 font-serif text-[24px] font-medium leading-[1.25] tracking-[-0.01em] lg:text-[26px]">
            {heading}
          </h2>
          <p className="mt-2 max-w-[440px] font-serif text-[16px] leading-[1.55] text-ink/70 lg:text-[17px]">
            {description}
          </p>
          <Link
            href="/"
            className="mt-6 flex h-9 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-white transition-colors hover:bg-black"
          >
            Back to Subscriptions
          </Link>
        </section>
      </div>
    </main>
  );
}
