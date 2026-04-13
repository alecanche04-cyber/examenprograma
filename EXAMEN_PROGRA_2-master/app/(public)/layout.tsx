import { Navbar } from "@/components/Navbar";
import Link from "next/link";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-background mt-auto border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-muted-foreground text-sm">
            © 2026 LUXU Inc. All rights reserved.
          </div>
          <div className="flex space-x-8">
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Privacy</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Terms</Link>
            <Link className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium" href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
