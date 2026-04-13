import { ReactNode } from "react";
import Link from "next/link";
import { Bell, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navLinks = [
    { name: "Dashboard", href: "/admin" },
    { name: "Listings", href: "/admin/listings" },
    { name: "Tenants", href: "/admin/tenants" },
    { name: "Finance", href: "/admin/finance" },
  ];

  return (
    <div className="min-h-screen bg-[#EEF6F6] dark:bg-[#0F231F] font-sans text-[#19322F]">
      {/* Admin Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-[#0F231F] dark:border-[#19322F] px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-[#006655]">
            <div className="bg-[#006655] text-white p-1 rounded">H</div>
            <span>Haven</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#006655] ${
                  link.name === "Dashboard" ? "text-[#006655] border-b-2 border-[#006655]" : "text-[#5C706D]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-[#5C706D]">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3 border-l pl-4 dark:border-[#19322F]">
            <div className="hidden lg:block text-right">
              <p className="text-sm font-semibold">Alex Morgan</p>
              <p className="text-xs text-[#5C706D]">Premium Agent</p>
            </div>
            <Avatar className="h-9 w-9 border-2 border-[#006655]">
              <AvatarImage src="" />
              <AvatarFallback className="bg-[#EEF6F6] text-[#006655]">AM</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-8 py-8">
        {children}
      </main>

      {/* Footer (Optional, based on visual analysis) */}
      <footer className="border-t py-6 text-center text-sm text-[#5C706D] dark:border-[#19322F]">
        © 2026 Haven Property Management. All rights reserved.
      </footer>
    </div>
  );
}
