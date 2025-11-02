'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navigationRoutes } from '@/lib/routes';
import type { NavItem } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ChevronDown, X, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useTranslation } from '@/hooks/useTranslation';


function Logo() {
  const { t } = useTranslation();
  return (
    <Link href="/" className="flex items-center space-x-2">
       <span className="h-8 w-8">
        <img src="/image/log.png" alt="Logo" className="h-full w-full" />
       </span>
      <span className="font-bold text-xl font-headline text-foreground">{t('common.appName')}</span>
    </Link>
  );
}
function LanguageSwitcher() {
  const { setLanguage } = useTranslation();
  return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setLanguage('sv')}>
          Svenska
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('en')}>
          English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  
  const mainNavItems = navigationRoutes(t as any).filter(item => ['Verksamhet', 'EU-samarbeten', 'Activities', 'EU Collaborations'].includes(item.name));

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0 pt-0">
                <div className="flex justify-between items-center py-4 px-6 border-b">
                   <Logo />
                  <SheetTrigger asChild>
                     <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                       <X className="h-6 w-6" />
                       <span className="sr-only">Close Menu</span>
                     </Button>
                   </SheetTrigger>
                </div>
                <div className="p-4">
                  <nav className="flex flex-col space-y-2">
                     <Accordion type="single" collapsible className="w-full">
                      {(navigationRoutes(t as any)).map((item) => (
                        <MobileNavLink key={item.name} item={item} setOpen={setIsOpen} />
                      ))}
                    </Accordion>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        <div className="flex-1 md:flex-none">
            <Logo />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="hidden md:flex md:items-center md:space-x-6 text-sm font-medium">
            {mainNavItems.map((item) =>
              item.subItems ? (
                <NavDropdown key={item.name} item={item} />
              ) : (
                <NavLink key={item.name} href={item.path}>
                  {item.name}
                </NavLink>
              )
            )}
             <NavLink href="/events">{t('nav.events')}</NavLink>
          </nav>
           <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-accent',
        isActive ? 'text-accent' : 'text-foreground/60'
      )}
    >
      {children}
    </Link>
  );
}

function NavDropdown({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = item.subItems?.some(sub => pathname.startsWith(sub.path));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={cn("px-2 text-sm font-medium hover:text-accent focus-visible:ring-0", isActive ? "text-accent" : "text-foreground/60")}>
          {item.name}
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {item.subItems?.map((subItem) => (
          <DropdownMenuItem key={subItem.name} asChild>
            <Link href={subItem.path}>{subItem.name}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileNavLink({ item, setOpen }: { item: NavItem; setOpen: (open: boolean) => void }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const isActive = item.path !== '#' ? pathname === item.path : item.subItems?.some(sub => pathname.startsWith(sub.path)) || false;

  const handleClick = () => {
    if(!item.subItems) {
      setOpen(false);
    }
  };
  
  if (item.name === 'Engage') {
      return null;
  }

  if(item.subItems) {
    return (
       <AccordionItem value={item.name} className="border-b-0">
        <AccordionTrigger className={cn("py-3 font-semibold hover:no-underline", isActive ? "text-accent" : "")}>
          {item.name}
        </AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col space-y-2 pl-4">
            {item.subItems.map(subItem => (
              <Link
                key={subItem.name}
                href={subItem.path}
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-md p-2 hover:bg-muted',
                  pathname === subItem.path ? 'text-accent' : 'text-foreground/80'
                )}
              >
                {subItem.name}
              </Link>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <Link
      href={item.path}
      onClick={handleClick}
      className={cn(
        'block rounded-md py-3 text-base hover:bg-muted px-3',
        isActive ? 'font-semibold text-accent' : 'font-medium text-foreground/80'
      )}
    >
      {item.name}
    </Link>
  );
}
