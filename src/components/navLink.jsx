"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ link }) => {
  const pathName = usePathname();

  return (
    <Link
      className={`px-4 py-2 font-heading font-black tracking-tighter transition-all duration-200 uppercase ${pathName === link.url
          ? "bg-brutalist-yellow text-brutalist-black border-2 border-brutalist-black shadow-[4px_4px_0px_0px_#000]"
          : "text-brutalist-black hover:bg-brutalist-black hover:text-brutalist-white"
        }`}
      href={link.url}
    >
      {link.title}
    </Link>
  );
};

export default NavLink;