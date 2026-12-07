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
      { title: "Escala 5x2 Pronta | Organize sua equipe" },
      {
        name: "description",
        content:
          "Crie sua escala 5x2 de forma simples e rápida. Conheça a solução para organizar os horários da sua equipe por R$ 27,90.",
      },
      { property: "og:title", content: "Escala 5x2 Pronta" },
      {
        property: "og:description",
        content: "Mais organização para sua equipe. Mais tranquilidade para você.",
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
    title: "Escalas organizadas",
    text: "Veja os dias de trabalho e as folgas em um só lugar.",
  },
  {
    icon: UsersRound,
    title: "Sua equipe em sintonia",
    text: "Organize os colaboradores e facilite a rotina da equipe.",
  },
  {
    icon: Clock3,
    title: "Horários sob controle",
    text: "Tenha uma visão clara dos horários de cada colaborador.",
  },
  {
    icon: LayoutDashboard,
    title: "Uma visão mais simples",
    text: "Consulte as informações em um painel organizado e intuitivo.",
  },
  {
    icon: Settings2,
    title: "Do seu jeito",
    text: "Configure a organização da escala de acordo com sua equipe.",
  },
  {
    icon: FileText,
    title: "Tudo fácil de consultar",
    text: "Visualize suas escalas e acompanhe o planejamento.",
  },
];
const steps = [
  { title: "Acesse a plataforma", text: "Entre no ambiente de gerenciamento." },
  { title: "Configure sua escala", text: "Defina os dias e os horários de trabalho." },
  { title: "Organize sua equipe", text: "Configure os colaboradores e seus horários." },
  { title: "Consulte sua escala", text: "Visualize o planejamento organizado." },
];
const questions = [
  [
    "O que é a Escala 5x2 Pronta?",
    "É uma solução digital para auxiliar na organização das escalas de trabalho, dos horários e da equipe.",
  ],
  [
    "Como funciona o acesso?",
    "Confira as condições de acesso e de entrega apresentadas no checkout da Cakto antes de concluir a compra.",
  ],
  [
    "O que significa uma escala 5x2?",
    "É uma organização com cinco dias de trabalho e dois dias de folga. A distribuição deve respeitar as regras aplicáveis à sua equipe.",
  ],
  [
    "Como realizar a compra?",
    "Clique em qualquer botão de compra. Você será direcionado ao checkout da Cakto, na mesma aba, para consultar as condições e concluir o pagamento.",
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
              <span /> GESTÃO DE ESCALAS, SEM COMPLICAÇÃO
            </div>
            <h1>
              Crie sua escala 5x2 de forma <em>simples e rápida.</em>
            </h1>
            <p>
              Organize os horários da sua equipe e facilite a criação das escalas de trabalho. Menos
              complicação, mais tempo para o que importa.
            </p>
            <div className="hero-actions">
              <BuyButton>Começar agora</BuyButton>
              <Link search={true} to="/" hash="como-funciona" className="secondary-button">
                Conhecer a plataforma <ChevronRight size={17} />
              </Link>
            </div>
            <div className="hero-checks">
              <span>
                <Check size={15} /> Fácil de organizar
              </span>
              <span>
                <Check size={15} /> Visão clara da equipe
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
              <strong>Planejamento simplificado</strong>
              <small>Trabalho e folgas bem definidos</small>
            </span>
          </div>
          <div>
            <UsersRound />
            <span>
              <strong>Equipe organizada</strong>
              <small>Cada pessoa no seu horário</small>
            </span>
          </div>
          <div>
            <Clock3 />
            <span>
              <strong>Mais praticidade na rotina</strong>
              <small>Informações fáceis de consultar</small>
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
            <span className="plan-label">ESCALA 5X2 PRONTA</span>
            <h3>
              Seu próximo passo para
              <br />
              uma rotina organizada.
            </h3>
            <div className="price">
              <span>R$</span> 27<small>,90</small>
            </div>
            <p className="price-caption">Condições de acesso disponíveis no checkout.</p>
            <div className="price-divider" />
            <ul>
              {[
                "Acesso à plataforma",
                "Organização de escalas 5x2",
                "Gerenciamento de equipe e horários",
                "Interface de visualização das escalas",
              ].map((feature) => (
                <li key={feature}>
                  <Check size={18} /> {feature}
                </li>
              ))}
            </ul>
            <BuyButton>Quero começar agora</BuyButton>
            <div className="secure-line">
              <LockKeyhole size={13} /> Você será direcionado à Cakto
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
            <h2>Pronto para simplificar sua escala?</h2>
            <p>Dê o primeiro passo para uma equipe mais organizada.</p>
          </div>
          <BuyButton>Começar agora</BuyButton>
        </div>
      </section>
    </main>
  );
}
