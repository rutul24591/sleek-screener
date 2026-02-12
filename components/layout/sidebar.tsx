"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  disabled?: boolean;
  badge?: string;
}

function HomeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polygon points="12,2 2,7 12,12 22,7 12,2" />
      <polyline points="2,17 12,22 22,17" />
      <polyline points="2,12 12,17 22,12" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27,6.96 12,12.01 20.73,6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

const commodityItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: <HomeIcon /> },
  { title: "Physical", href: "/physical", icon: <CubeIcon /> },
  { title: "MCX", href: "/commodities/mcx", icon: <ChartIcon /> },
  { title: "COMEX", href: "/commodities/comex", icon: <ChartIcon /> },
  { title: "SHFE", href: "/commodities/shfe", icon: <ChartIcon /> },
  { title: "LME", href: "/commodities/lme", icon: <ChartIcon /> },
];

const etfItems: NavItem[] = [
  { title: "India ETFs", href: "/etfs/india", icon: <LayersIcon /> },
  { title: "USA ETFs", href: "/etfs/usa", icon: <LayersIcon /> },
];

const investmentItems: NavItem[] = [
  { title: "Stocks", href: "/stocks", icon: <ChartIcon /> },
  { title: "Mutual Funds", href: "/mutual-funds", icon: <LayersIcon /> },
];

const utilityItems: NavItem[] = [
  { title: "Watchlist", href: "/watchlist", icon: <StarIcon /> },
  { title: "Settings", href: "/settings", icon: <SettingsIcon /> },
];

export function Sidebar() {
  const pathname = usePathname();

  const NavLink = ({ item }: { item: NavItem }) => {
    const isActive =
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(item.href));

    if (item.disabled) {
      return (
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sidebar-foreground/40 cursor-not-allowed",
          )}
        >
          {item.icon}
          <span>{item.title}</span>
          {item.badge && (
            <span className="ml-auto text-xs bg-linear-to-r from-amber-500/20 to-orange-500/20 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/30">
              {item.badge}
            </span>
          )}
        </div>
      );
    }

    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200",
          isActive
            ? "bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-md shadow-violet-500/25"
            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground",
        )}
      >
        {item.icon}
        <span className="font-medium">{item.title}</span>
      </Link>
    );
  };

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-3">
          {/* Commodities Section */}
          <div className="mb-2">
            <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-violet-400/80">
              Commodities
            </h2>
            {commodityItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>

          <Separator className="my-2" />

          {/* ETFs Section */}
          <div className="mb-2">
            <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-purple-400/80">
              ETFs
            </h2>
            {etfItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>

          <Separator className="my-2" />

          {/* Investments Section */}
          <div className="mb-2">
            <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-fuchsia-400/80">
              Investments
            </h2>
            {investmentItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>

          <Separator className="my-2" />

          {/* Utility Section */}
          <div>
            {utilityItems.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </div>
        </nav>
      </div>
    </aside>
  );
}
