'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Icons } from '@/components/icons';
import { ChevronDown, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Menu } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  {
    href: '/solutions',
    label: 'Solutions',
    subLinks: [
        { href: '/regulations', label: 'Regulations Repository' },
        { href: '/compliance-check', label: 'Compliance Check' }
    ],
  },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) =>
      link.subLinks ? (
        <DropdownMenu key={link.href}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                'flex items-center gap-1',
                pathname?.startsWith(link.href) && 'text-accent',
                !isMobile && 'hover:bg-transparent hover:text-accent'
              )}
            >
              {link.label} <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {link.subLinks.map((subLink) => (
              <DropdownMenuItem key={subLink.href} asChild>
                <Link href={subLink.href}>{subLink.label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button
          key={link.href}
          variant="ghost"
          asChild
          className={cn(
            isMobile && 'w-full justify-start',
            pathname === link.href && 'text-accent',
             !isMobile && 'hover:bg-transparent hover:text-accent'
          )}
        >
          <Link href={link.href}>{link.label}</Link>
        </Button>
      )
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Icons.logo className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">
              Solytics Partners
            </span>
          </Link>
          <nav className="flex items-center space-x-1 lg:space-x-2 text-sm">
            {renderNavLinks()}
          </nav>
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="p-4">
                <Link href="/" className="mb-6 flex items-center space-x-2">
                  <Icons.logo className="h-6 w-6" />
                  <span className="font-bold">Solytics Partners</span>
                </Link>
                <nav className="flex flex-col space-y-2">
                  {renderNavLinks(true)}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button variant="outline" asChild>
            <Link href="#">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="#">Request a Demo</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
