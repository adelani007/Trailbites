import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Mountain, List, Settings, Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home', icon: Mountain },
    { href: '/planner', label: 'Meal Planner', icon: List },
    { href: '/list', label: 'Shopping List', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <div className="bg-primary p-1.5 rounded-md">
                <Mountain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl tracking-wide text-foreground uppercase">TrailByte</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <span className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                    isActive ? "text-primary font-bold" : "text-muted-foreground"
                  )}>
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="touch-target">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-6">
                <div className="font-heading font-bold text-2xl px-2">Menu</div>
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location === item.href;
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <span className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-md text-lg font-medium transition-colors touch-target",
                          isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                        )}>
                          <Icon className="h-5 w-5" />
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1 container max-w-screen-2xl px-4 py-6 md:py-10">
        {children}
      </main>

      <footer className="border-t border-border/40 py-6 md:py-8 bg-muted/20">
        <div className="container px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-sm text-muted-foreground">
          <p>© 2025 ADUTECH EMPIRE. Built for the wild.</p>
          <p>Remember to Leave No Trace.</p>
        </div>
      </footer>
    </div>
  );
}
