"use client";

import { ChevronDown, Globe2, Menu, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { bookingPath, cartCount, cartPath, emptyCartCount, schedulePath, subscribeToCart } from "@/lib/booking";

export function Wordmark() {
  return (
    <Link href="/" prefetch={false} aria-label="Bangla Boxing Stadium home" className="inline-flex w-fit shrink-0 items-center gap-2.5 text-white">
      <Image src="/media/logo.webp" width={43} height={43} alt="" className="size-10 object-contain sm:size-[43px]" />
      <span className="leading-[1.07]">
        <span className="block text-[0.9375rem] font-extrabold tracking-[-0.025em]">BANGLA BOXING</span>
        <span className="mt-0.5 block text-[0.56rem] font-semibold tracking-[0.29em] text-neutral-300">STADIUM · PHUKET</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useSyncExternalStore(subscribeToCart, cartCount, emptyCartCount);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);
  const navLink = (href: string, label: string) => {
    const active = href === "/" ? pathname === href : pathname.startsWith(href);
    return <Link href={href} prefetch={href === "/" || href === schedulePath || href === bookingPath ? false : undefined} aria-current={active ? "page" : undefined} className={active ? "nav-current" : undefined} onClick={closeMenu}>{label}</Link>;
  };
  const cartContents = (
    <>
      <ShoppingBag size={19} aria-hidden="true" />
      {count > 0 && <span className="absolute top-0 right-0 grid size-5 place-items-center rounded-full bg-brand text-[0.625rem] font-bold">{count}</span>}
    </>
  );
  const cartClassName = "relative grid size-11 place-items-center rounded-lg hover:bg-white/10";
  const nav = (
    <>
      {navLink("/", "Home")}
      {navLink(schedulePath, "Fight Schedule")}
      {navLink("/blog/", "Blog")}
      {navLink("/gallery/", "Gallery")}
      {navLink("/about/", "About")}
      {navLink("/contact/", "Contact Us")}
    </>
  );

  return (
    <header className="relative z-20 border-b border-white/10 bg-ink text-white">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:bg-white focus:p-3 focus:text-ink">Skip to content</a>
      <div className="wrap flex h-[70px] items-center justify-between gap-3 lg:h-[78px]">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-5 text-xs font-medium whitespace-nowrap text-neutral-300 min-[1080px]:flex lg:gap-6 xl:gap-8 [&>a]:flex [&>a]:h-full [&>a]:items-center [&>a:hover]:text-white [&>button:hover]:text-white [&>.nav-current]:border-b-2 [&>.nav-current]:border-brand [&>.nav-current]:text-white">
          {nav}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2.5">
          <details className="group relative">
            <summary className="flex h-11 list-none items-center gap-1.5 px-1 text-xs font-semibold sm:px-2">
              <Globe2 size={16} aria-hidden="true" /><span>EN</span><ChevronDown className="hidden sm:block" size={12} aria-hidden="true" />
              <span className="sr-only">Language, English</span>
            </summary>
            <div className="absolute top-full right-0 w-36 rounded-lg border border-white/15 bg-carbon px-4 py-3 text-xs shadow-lg">English <span className="ml-1 text-neutral-300">✓</span></div>
          </details>
          <Link href={cartPath} prefetch={false} aria-current={pathname.startsWith(cartPath) ? "page" : undefined} aria-label={count ? `Cart, ${count} tickets` : "Cart"} className={cartClassName}>{cartContents}</Link>
          <Link href={bookingPath} prefetch={false} className="button button-primary hidden min-h-10 px-4 py-2 min-[480px]:inline-flex">Book Tickets</Link>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-lg hover:bg-white/10 min-[1080px]:hidden" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-b border-white/15 bg-ink px-5 py-4 text-sm font-medium shadow-xl min-[1080px]:hidden [&>a]:block [&>a]:py-3 [&>button]:py-3 [&>.nav-current]:text-red-400">
        {nav}
        <Link href={bookingPath} prefetch={false} onClick={closeMenu} className="button button-primary mt-2 w-fit min-[480px]:hidden">Book Tickets</Link>
      </nav>
    </header>
  );
}
