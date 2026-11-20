"use client"

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navs = [
  { id: 1, title: "Features", href: "/" },
  { id: 2, title: "Example", href: "/Example" },
  { id: 3, title: "Pricing", href: "/pricing" },
  { id: 4, title: "Demo", href: "/Demo" },
  { id: 5, title: "Resources", href: "/Resources" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <div>
      <nav className="flex gap-10">
        {navs.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={
              pathname === item.href
                ? "text-white "
                : "text-black"
            }
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  );
}
