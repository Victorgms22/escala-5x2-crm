import { Link } from "@tanstack/react-router";
import { CalendarDays, Menu, X } from "lucide-react";
import { useState } from "react";
import { BuyButton } from "./BuyButton";

const nav = [
  { label: "Início", hash: "inicio" },
  { label: "Como funciona", hash: "como-funciona" },
  { label: "Benefícios", hash: "beneficios" },
  { label: "Planos", hash: "planos" },
  { label: "Dúvidas", hash: "faq" },
];
export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link search={true} to="/" className="wordmark">
          <span className="brand-icon">
            <CalendarDays size={22} />
          </span>
          <span>
            Escala <b>5x2</b> <small>PRONTA</small>
          </span>
        </Link>
        <nav className={`site-nav ${menu ? "is-open" : ""}`} aria-label="Navegação principal">
          {nav.map((item) => (
            <Link
              key={item.hash}
              search={true}
              to="/"
              hash={item.hash}
              onClick={() => setMenu(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <BuyButton className="header-buy">Começar agora</BuyButton>
        <button
          className="menu-toggle"
          aria-label={menu ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link search={true} to="/" className="footer-brand">
            Escala 5x2 Pronta
          </Link>
          <p>
            Mais organização para sua equipe.
            <br />
            Mais tranquilidade para você.
          </p>
        </div>
        <div className="footer-links">
          <Link search={true} to="/" hash="inicio">
            Início
          </Link>
          <Link search={true} to="/" hash="planos">
            Planos
          </Link>
          <Link search={true} to="/" hash="faq">
            Perguntas frequentes
          </Link>
        </div>
        <div className="footer-links">
          <Link search={true} to="/privacidade">
            Política de privacidade
          </Link>
          <Link search={true} to="/termos">
            Termos de uso
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Escala 5x2 Pronta. Todos os direitos reservados.</span>
        <span>Feito para simplificar sua rotina.</span>
      </div>
    </footer>
  );
}
