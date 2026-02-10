import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/meetings/new", label: "New meeting" },
  { href: "/account/billing", label: "Billing" }
];

export function Sidebar() {
  return (
    <aside className="hidden w-56 border-r bg-card/40 px-3 py-4 text-sm md:block">
      <nav className="space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

