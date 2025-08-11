
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { IconLogo } from "@/components/icons";
import { useState } from "react";
import { usePathname } from 'next/navigation';
import { ModeToggle } from "@/components/mode-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <IconLogo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              FusionXpatial
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-bold">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-primary ${pathname === link.href ? 'text-primary' : 'text-foreground/60'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center space-x-2 mb-6">
              <IconLogo className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">FusionXpatial</span>
            </Link>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                   className={`px-4 py-2 rounded-l-md font-bold hover:bg-muted ${pathname === link.href ? 'bg-muted text-primary' : 'text-foreground/80'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
             <div className="mt-6 flex flex-col space-y-2 px-4">
                <Button asChild>
                  <Link href="/auth/login" onClick={() => setIsOpen(false)}>Login</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/auth/register" onClick={() => setIsOpen(false)}>Register</Link>
                </Button>
              </div>
          </SheetContent>
        </Sheet>
        
        <Link href="/" className="flex items-center space-x-2 md:hidden">
            <IconLogo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">FusionXpatial</span>
        </Link>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
           <ModeToggle />
          <div className="hidden md:flex md:items-center md:space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Register</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
