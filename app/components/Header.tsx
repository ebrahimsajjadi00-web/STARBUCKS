import Link from "next/link";
import { title } from "process";

const links = [
  { id: 1, title: " Features", href: "/" },
  { id: 2, title: "Example", href: "/Example" },
  { id: 3, title: "Pricing", href: "/pricing" },
  { id: 4, title:  "Demo",  href:  "/Demo" },
  { id: 4, title:   "Resources", href: "/Resources"}
];

export default function Header() {
  return (
    <header className="bg-gray-900 text-white p-5">
      <nav  className="flex justify-between items-center">
        {links.map((item) => (
          <Link key={item.id} href={item.href}>
            {item.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}