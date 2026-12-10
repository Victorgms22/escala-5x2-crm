import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCheck,
  Clock3,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  Settings2,
  ShieldCheck,
  UsersRound,
  ChevronRight,
} from "lucide-react";
import { BuyButton } from "../components/BuyButton";
import { startPageTracking } from "../lib/meta-pixel";
import testimonials from "../assets/depoimentos.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Escala 5x2 – App Gerador de Escala de Folgas | R$ 27,90" },
      {
        name: "description",
        content:
          "App que monta a escala de folgas 5x2 da sua equipe: 2 folgas por funcionário, aviso se faltar gente e envio pelo WhatsApp. Pagamento único de R$ 27,90.",
      },
      { property: "og:title", content: "Escala 5x2 – App Gerador de Escala de Folgas | R$ 27,90" },
      {
        property: "og:description",
        content:
          "App que monta a escala de folgas 5x2 da sua equipe: 2 folgas por funcionário, aviso se faltar gente e envio pelo WhatsApp. Pagamento único de R$ 27,90.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
const features = [
  {
    icon: CalendarDays,
    title: "Folgas automáticas",
    text: "2 folgas por funcionário, sem fazer conta na mão.",
  },
  {
    icon: UsersRound,
    title: "Aviso de falta de gente",
    text: "O app avisa na hora quando algum dia fica descoberto.",
  },
  {
    icon: Clock3,
    title: "Rodízio justo de fim de semana",
    text: "Sábados e domingos divididos de forma justa na equipe.",
  },
  {
    icon: LayoutDashboard,
    title: "Refazer com 1 toque",
    text: "Mudou alguém? Refaça a escala inteira com um toque.",
  },
  {
    icon: Settings2,
    title: "PDF e WhatsApp",
    text: "Imprima em PDF ou envie a folga de cada pessoa pelo WhatsApp.",
  },
  {
    icon: FileText,
    title: "Com a cara da sua empresa",
    text: "Use o nome, a logo e a cor da sua empresa. Funciona no celular e no computador.",
  },
];
const steps = [
  { title: "Cadastre sua equipe", text: "Coloque o nome de cada funcionário." },
  { title: "O app monta a escala", text: "Com 2 folgas por pessoa e rodízio de fim de semana." },
  { title: "Confira os avisos", text: "Se algum dia ficar com pouca gente, você vê na hora." },
  { title: "Imprima ou envie", text: "Gere o PDF ou mande a folga de cada um pelo WhatsApp." },
];
const questions = [
  [
    "O que é o app?",
    "App que monta a escala de folgas 5x2 da sua equipe, com 2 folgas por funcionário, aviso de falta de gente e rodízio de fim de semana.",
  ],
  [
    "Como recebo o acesso?",
    "Depois que o pagamento é confirmado, o acesso é liberado pela Cakto. Os detalhes aparecem no checkout.",
  ],
  ["Funciona no celular?", "Sim, funciona no celular e no computador."],
  ["Preciso pagar mensalidade?", "Não. O pagamento é único."],
  [
    "Como pago?",
    "Clique em qualquer botão de compra. Você abre o checkout da Cakto na mesma aba e escolhe a forma de pagamento.",
  ],
  [
    "O que significa uma escala 5x2?",
    "É uma organização com cinco dias de trabalho e dois dias de folga. A distribuição deve respeitar as regras aplicáveis à sua equipe.",
  ],
];
function SchedulePreview() {
  const team = [
    { name: "Ana Souza", job: "Atendimento", initials: "AS", rest: [5, 6] },
    { name: "Bruno Lima", job: "Operações", initials: "BL", rest: [0, 6] },
    { name: "Carla Santos", job: "Atendimento", initials: "CS", rest: [0, 1] },
    { name: "Diego Alves", job: "Operações", initials: "DA", rest: [5, 6] },
  ];
  return (
    <div className="preview-wrap">
      <div className="schedule-window" aria-label="Exemplo ilustrativo de uma escala semanal">
        <div className="window-bar">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span>ESCALA 5X2 PRONTA</span>
          <LockKeyhole size={12} />
        </div>
        <div className="schedule-app">
          <aside className="schedule-sidebar">
            <CalendarDays />
            <LayoutDashboard />
            <UsersRound />
            <Clock3 />
            <Settings2 />
          </aside>
          <div className="schedule-content">
            <div className="schedule-heading">
              <div>
                <small>VISÃO GERAL</small>
                <h3>Escala da equipe</h3>
              </div>
              <span className="ready">
                <span /> Organizada
              </span>
            </div>
            <div className="preview-stats">
              <div>
                <UsersRound size={16} />
                <strong>04</strong>
                <small>Colaboradores</small>
              </div>
              <div>
                <CalendarDays size={16} />
                <strong>5x2</strong>
                <small>Modelo da escala</small>
              </div>
              <div>
                <CheckCheck size={16} />
                <strong>100%</strong>
                <small>Equipe organizada</small>
              </div>
            </div>
            <div className="week-heading">
              <strong>Planejamento semanal</strong>
              <span>Segunda a domingo</span>
            </div>
            <div className="schedule-table">
              <table>
                <thead>
                  <tr>
                    <th>Colaborador</th>
                    {["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"].map((day) => (
                      <th key={day}>{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {team.map((person) => (
                    <tr key={person.name}>
                      <td>
                        <span className="avatar">{person.initials}</span>
                        <span>
                          <b>{person.name}</b>
                          <small>{person.job}</small>
                        </span>
                      </td>
                      {Array.from({ length: 7 }, (_, day) => (
                        <td key={day}>
                          <span className={person.rest.includes(day) ? "day-off" : "day-work"}>
                            {person.rest.includes(day) ? "Folga" : "08–17h"}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-key">
              <span>
                <i className="work-key" /> Dia de trabalho
              </span>
              <span>
                <i className="rest-key" /> Dia de folga
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="preview-note">
        <span className="note-icon">
          <Check size={19} />
        </span>
        <span>
          <strong>Uma rotina mais organizada</strong>
          <small>Trabalho e folgas em uma visão clara.</small>
        </span>
      </div>
      <p className="illustration-label">Exemplo ilustrativo de organização da escala</p>
    </div>
  );
}
function Index() {
  useEffect(() => startPageTracking(), []);
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span /> A ESCALA 5X2 COMEÇA A VALER EM 16/12
            </div>
            <h1>
              Monte a escala de folgas da sua equipe <em>sem planilha e sem dor de cabeça.</em>
            </h1>
            <p>
              O app monta sozinho a escala 5x2: 2 folgas por funcionário, aviso se faltar gente em
              algum dia e rodízio justo de fim de semana. Pagamento único de R$ 27,90.
            </p>
            <div className="hero-actions">
              <BuyButton>Quero montar minha escala</BuyButton>
              <Link search={true} to="/" hash="como-funciona" className="secondary-button">
                Ver como funciona <ChevronRight size={17} />
              </Link>
            </div>
            <div className="hero-checks">
              <span>
                <Check size={15} /> Pagamento único
              </span>
              <span>
                <Check size={15} /> Funciona no celular e no computador
              </span>
            </div>
          </div>
          <SchedulePreview />
        </div>
      </section>
      <section className="quick-benefits">
        <div className="container quick-grid">
          <div>
            <CalendarDays />
            <span>
              <strong>2 folgas por funcionário</strong>
              <small>Escala 5x2 montada automaticamente</small>
            </span>
          </div>
          <div>
            <UsersRound />
            <span>
              <strong>Aviso na hora</strong>
              <small>Se faltar gente em algum dia, o app avisa</small>
            </span>
          </div>
          <div>
            <Clock3 />
            <span>
              <strong>Refaça com 1 toque</strong>
              <small>Mudou alguma coisa? Refaça a escala inteira</small>
            </span>
          </div>
        </div>
      </section>
      <section className="section" id="como-funciona">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">SIMPLES, DO INÍCIO AO FIM</span>
            <h2>
              Sua escala organizada.
              <br />
              Sua rotina mais tranquila.
            </h2>
            <p>
              Uma forma mais simples de planejar os dias de trabalho
              <br className="desktop-break" /> e manter todo mundo na mesma página.
            </p>
          </div>
          <div className="how-grid">
            {steps.map((step, i) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {i < 3 && <ArrowRight className="step-arrow" size={20} />}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft-section" id="beneficios">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">MAIS CONTROLE. MENOS COMPLICAÇÃO.</span>
            <h2>
              Tudo o que você precisa
              <br />
              para organizar sua escala.
            </h2>
            <p>Os recursos certos para deixar o planejamento da equipe mais fácil.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-icon">
                  <feature.icon size={24} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section testimonials">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">QUEM USA, CONTA</span>
            <h2>Mais facilidade na vida real.</h2>
            <p>Mensagens recebidas de clientes do Completo + App.</p>
          </div>
          <img
            src={testimonials.url}
            width={1673}
            height={626}
            loading="lazy"
            alt="Três depoimentos de WhatsApp de clientes do Completo + App: relatam facilidade para criar escalas, organizar a empresa e planejar a equipe da loja."
            className="testimonials-image"
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>O que muda com a escala 5x2</h2>
            <p>
              A partir de 16/12, a nova regra prevê 2 dias de descanso por semana, com 1 deles
              preferencialmente no domingo, e jornada de até 42 horas semanais. Quem monta escala de
              equipe precisa se organizar. Informação geral com base na Emenda Constitucional
              141/2026; não substitui orientação jurídica ou contábil.
            </p>
          </div>
        </div>
      </section>
      <section className="pricing-section" id="planos">
        <div className="container pricing-grid">
          <div className="pricing-copy">
            <span className="hero-eyebrow">DÊ O PRÓXIMO PASSO</span>
            <h2>
              Uma equipe organizada
              <br />
              começa com uma
              <br />
              <em>escala bem feita.</em>
            </h2>
            <p>
              Simplifique o planejamento e tenha uma visão mais clara dos horários da sua equipe.
            </p>
            <div className="pricing-trust">
              <ShieldCheck size={23} />
              <span>
                Pagamento no checkout da Cakto
                <br />
                <small>Confira as condições antes de comprar.</small>
              </span>
            </div>
          </div>
          <div className="price-card">
            <span className="plan-label">ESCALA 5X2 – APP GERADOR DE ESCALA DE FOLGAS</span>
            <h3>
              Monte a escala da sua
              <br />
              equipe hoje.
            </h3>
            <div className="price">
              <span>R$</span> 27<small>,90</small>
            </div>
            <p className="price-caption">
              Pagamento único. Valor final confirmado no checkout da Cakto.
            </p>
            <div className="price-divider" />
            <ul>
              {[
                "Escala 5x2 montada automaticamente",
                "Aviso quando faltar gente",
                "PDF e envio pelo WhatsApp",
                "Seu nome, logo e cor",
                "Funciona no celular e no computador",
              ].map((feature) => (
                <li key={feature}>
                  <Check size={18} /> {feature}
                </li>
              ))}
            </ul>
            <BuyButton>Quero minha escala agora</BuyButton>
            <div className="secure-line">
              <LockKeyhole size={13} /> Você será direcionado ao checkout da Cakto
            </div>
          </div>
        </div>
      </section>
      <section className="section faq-section" id="faq">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">PODEMOS AJUDAR?</span>
            <h2>
              Perguntas
              <br />
              frequentes.
            </h2>
            <p>
              O que você precisa saber
              <br />
              antes de começar.
            </p>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span>+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="container">
          <div>
            <h2>Pronto para montar a escala da sua equipe?</h2>
            <p>Pagamento único de R$ 27,90.</p>
          </div>
          <BuyButton>Quero minha escala agora</BuyButton>
        </div>
      </section>
    </main>
  );
}
