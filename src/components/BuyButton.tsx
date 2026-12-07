import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CHECKOUT_URL } from "../lib/checkout-config";
import { buildCheckoutUrl, scheduleCheckout } from "../lib/checkout";
import { trackCheckout } from "../lib/meta-pixel";

export function BuyButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [href, setHref] = useState(CHECKOUT_URL);
  const busy = useRef(false);
  const search = useRouterState({ select: (s) => s.location.searchStr });
  useEffect(() => {
    setHref(buildCheckoutUrl(window.location.search));
  }, [search]);
  function buy(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    scheduleCheckout(window.location.search, trackCheckout, (url) => window.location.assign(url));
  }
  return (
    <a className={`buy-button ${className}`} href={href} onClick={buy} data-testid="buy-button">
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}
