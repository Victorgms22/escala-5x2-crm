import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { canTrack, needsAnswer, onConsentChange, readChoice, saveChoices } from "../lib/consent";

export function PrivacyChoices() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const policy = pathname === "/privacidade";
  useEffect(() => {
    let alive = true;
    // Synchronize the built-in signals independently from advertising.
    void canTrack("analytics");
    void needsAnswer(["analytics", "advertising"]).then((answer) => {
      if (alive) setOpen(answer);
    });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(
    () =>
      onConsentChange(() => {
        setAnalytics(readChoice("analytics") === "granted");
        setAdvertising(readChoice("advertising") === "granted");
      }),
    [],
  );
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !policy) {
      if (!element.open) element.showModal();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        element.close();
        document.body.style.overflow = previous;
      };
    }
    if (element.open) element.close();
    return undefined;
  }, [open, policy]);
  function showSettings() {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
    setGpc(
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    );
    setSettings(true);
    setOpen(true);
  }
  function save(a: boolean, b: boolean) {
    saveChoices({ analytics: a ? "granted" : "denied", advertising: b ? "granted" : "denied" });
    setOpen(false);
    setSettings(false);
  }
  const content = (
    <>
      <span className="eyebrow">SUA PRIVACIDADE</span>
      <h2 id="privacy-title">
        {settings ? "Suas preferências" : "Você escolhe o que compartilhar"}
      </h2>
      <p>
        Contamos visitas sem identificar você. Se aceitar, também medimos cliques. Com sua
        autorização, usamos cookies para medir nossos anúncios e suas interações com a oferta. Isso
        nos ajuda a melhorar o site e medir nossa publicidade.
      </p>
      <Link search={true} to="/privacidade" className="text-link">
        Leia a política de privacidade
      </Link>
      {settings ? (
        <div className="privacy-settings">
          <div className="setting">
            <span>
              <strong>Necessários</strong>
              <small>Permitem o funcionamento do site.</small>
            </span>
            <span>Sempre ativos</span>
          </div>
          {gpc && (
            <p>
              O sinal de privacidade do seu navegador está ativo. O rastreamento está bloqueado.
            </p>
          )}
          <label className="setting">
            <span>
              <strong>Análise, fornecida pela Lovable</strong>
              <small>Mede visitas e cliques.</small>
            </span>
            <input
              role="switch"
              type="checkbox"
              checked={analytics && !gpc}
              disabled={gpc}
              onChange={(e) => setAnalytics(e.target.checked)}
              aria-label="Permitir análise"
            />
          </label>
          <label className="setting">
            <span>
              <strong>Publicidade, fornecida pela Meta</strong>
              <small>Mede anúncios e permite remarketing.</small>
            </span>
            <input
              role="switch"
              type="checkbox"
              checked={advertising && !gpc}
              disabled={gpc}
              onChange={(e) => setAdvertising(e.target.checked)}
              aria-label="Permitir publicidade"
            />
          </label>
          <button
            className="privacy-action"
            onClick={() => save(analytics && !gpc, advertising && !gpc)}
          >
            Salvar preferências
          </button>
        </div>
      ) : (
        <>
          <div className="privacy-actions">
            <button className="privacy-action" onClick={() => save(false, false)}>
              Recusar tudo
            </button>
            <button className="privacy-action" onClick={() => save(true, true)}>
              Aceitar tudo
            </button>
          </div>
          <button className="settings-link" onClick={showSettings}>
            Configurações de cookies
          </button>
        </>
      )}
    </>
  );
  return (
    <>
      <div className="privacy-control">
        <button onClick={showSettings}>Configurações de cookies</button>
      </div>
      <dialog
        ref={dialog}
        className="privacy-dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        onCancel={(e) => e.preventDefault()}
      >
        {!policy && content}
      </dialog>
      {open && policy && (
        <>
          <div className="privacy-policy-spacer" />
          <section className="privacy-panel" aria-labelledby="privacy-title">
            {content}
          </section>
        </>
      )}
    </>
  );
}
