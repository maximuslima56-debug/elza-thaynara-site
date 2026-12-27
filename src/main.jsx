JSX

import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays, Clock3, Heart, Menu, Sparkles, Wallet, Users, Bell,
  ChartNoAxesCombined, Settings, FileText, CheckCircle2, ArrowRight,
  ChevronDown, X, MessageCircle, Scissors, BadgeCheck, CreditCard,
  CalendarCheck, Flower2, Instagram
} from "lucide-react";
import { procedures, promotions } from "./data";
import "./style.css";

const money = n => n.toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});

const categoryOrder = [
  "Extensão de cílios",
  "Cílios em tufos",
  "Sobrancelhas",
  "Micropigmentação",
  "Maquiagem",
  "Depilação"
];

const categories = [
  "Todos",
  ...categoryOrder.filter(c => procedures.some(p => p.category === c))
];

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark">✧</div>
      <div className="brand-name">Elza Thaynara Lash Designer</div>
      <div className="brand-sub">LASH DESIGNER • BELEZA • ELEGÂNCIA</div>
    </div>
  );
}

function ProcedureIllustration({ category }) {
  let image = "/images/procedimentos/cilios.jpg";
  let alt = "Ilustração de cílios";

  if (category === "Sobrancelhas") {
    image = "/images/procedimentos/sobrancelhas.jpg";
    alt = "Ilustração de sobrancelhas";
  } else if (category === "Depilação") {
    image = "/images/procedimentos/depilacao.jpg";
    alt = "Ilustração de depilação";
  } else if (category === "Maquiagem") {
    image = "/images/procedimentos/olho-maquiagem.jpg";
    alt = "Ilustração de maquiagem dos olhos";
  } else if (category === "Micropigmentação") {
    image = "/images/procedimentos/sobrancelhas.jpg";
    alt = "Ilustração de sobrancelhas para micropigmentação";
  }

  return (
    <div className="procedure-art">
      <img src={image} alt={alt} />
      <span className="art-caption">{category}</span>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("site");
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    payment: "Pix"
  });
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem("elza-bookings") || "[]")
  );
  const [notice, setNotice] = useState("");
  const [promoOpen, setPromoOpen] = useState(false);

  const filtered = useMemo(
    () => category === "Todos"
      ? procedures
      : procedures.filter(p => p.category === category),
    [category]
  );

  function saveBooking(e) {
    e.preventDefault();

    if (
      !selected ||
      !booking.name ||
      !booking.phone ||
      !booking.date ||
      !booking.time
    ) {
      setNotice("Preencha todos os campos para solicitar o agendamento.");
      return;
    }

    const item = {
      ...booking,
      procedure: selected.name,
      variant: selected.variant,
      price: selected.price,
      id: Date.now(),
      status: "Aguardando confirmação"
    };

    const next = [item, ...bookings];
    setBookings(next);
    localStorage.setItem("elza-bookings", JSON.stringify(next));

    setShowBooking(false);
    setSelected(null);
    setNotice(
      "Solicitação registrada! O agendamento está aguardando confirmação da profissional."
    );
    setBooking({
      name: "",
      phone: "",
      date: "",
      time: "",
      payment: "Pix"
    });
  }

  function openBooking(p) {
    setSelected(p);
    setShowBooking(true);
    setNotice("");
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="app-shell">
      <header className="site-header">
        <button
          className="mobile-menu"
          onClick={() => setPage(page === "site" ? "admin" : "site")}
        >
          <Menu size={20} />
        </button>

        <Brand />

        <nav>
          <button
            className={page === "site" ? "nav-active" : ""}
            onClick={() => setPage("site")}
          >
            Início
          </button>
          <a href="#procedimentos">Procedimentos</a>
          <a href="#promocoes">Promoções</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="header-actions">
          <button className="outline-btn" onClick={() => setPage("admin")}>
            Área da profissional <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {page === "site" ? (
        <>
          <main>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <Sparkles size={15} /> REALCE SUA BELEZA
                </div>
                <h1>
                  Seu momento de<br />
                  <em>se sentir especial.</em>
                </h1>
                <p>
                  Realce sua beleza com cuidado, delicadeza e atenção em cada
                  detalhe. Escolha seu procedimento e solicite seu horário.
                </p>
                <div className="hero-actions">
                  <a className="gold-btn" href="#procedimentos">
                    Conhecer procedimentos <ArrowRight size={17} />
                  </a>
                  <a className="text-link" href="#contato">
                    Fale conosco
                  </a>
                </div>
                <div className="hero-note">
                  <Heart size={15} /> Beleza é se sentir bem!
                </div>
              </div>

              <div className="hero-art">
                <div className="hero-orbit"></div>
                <div className="hero-center">
                  <Flower2 size={56} />
                  <span>Elza<br />Thaynara</span>
                  <small>LASH DESIGNER</small>
                </div>
                <div className="floating-tag tag-one">
                  <Sparkles size={15} /> Atendimento com hora marcada
                </div>
                <div className="floating-tag tag-two">
                  ✦ Cuidado em cada detalhe
                </div>
              </div>
            </section>

            <section className="section" id="procedimentos">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">ESCOLHA SEU CUIDADO</div>
                  <h2>Nossos procedimentos</h2>
                  <p>Encontre o serviço ideal para você.</p>
                </div>
                <div className="section-flower">✧</div>
              </div>

              <div className="filters">
                {categories.map(c => (
                  <button
                    key={c}
                    className={category === c ? "filter active" : "filter"}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="procedure-grid">
                {filtered.map(p => (
                  <article className="procedure-card" key={p.id}>
                    <ProcedureIllustration category={p.category} />
                    <div className="procedure-info">
                      <div className="procedure-title">{p.name}</div>
                      <div className="procedure-variant">
                        {p.variant || "Procedimento de beleza"}
                      </div>
                      <div className="procedure-bottom">
                        <strong>{money(p.price)}</strong>
                        <button
                          aria-label="Agendar"
                          className="round-arrow"
                          onClick={() => openBooking(p)}
                        >
                          <ArrowRight size={17} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="promo-section" id="promocoes">
              <div className="promo-copy">
                <div className="eyebrow">
                  <Sparkles size={15} /> CONDIÇÃO ESPECIAL
                </div>
                <h2>
                  Um carinho a mais<br />
                  <em>para você.</em>
                </h2>
                <p>
                  Confira os valores promocionais disponíveis de terça a
                  quinta-feira, com pagamento em dinheiro ou Pix.
                </p>
                <button
                  className="gold-btn"
                  onClick={() => setPromoOpen(!promoOpen)}
                >
                  Ver combos promocionais <ArrowRight size={17} />
                </button>
              </div>

              <div className="promo-list">
                {promotions.map(p => (
                  <div className="promo-row" key={p.id}>
                    <span>{p.name}</span>
                    <strong>{money(p.price)}</strong>
                  </div>
                ))}
                <small>
                  Promoção válida de terça a quinta-feira. Pagamento em
                  dinheiro ou Pix.
                </small>
              </div>
            </section>

            <section className="steps-section">
              <div className="section-heading centered">
                <div>
                  <div className="eyebrow">SIMPLES E PRÁTICO</div>
                  <h2>Agende em poucos passos</h2>
                </div>
              </div>

              <div className="steps-grid">
                <div>
                  <span>01</span>
                  <Scissors />
                  <h3>Escolha o procedimento</h3>
                  <p>Veja as opções e selecione o serviço desejado.</p>
                </div>
                <div>
                  <span>02</span>
                  <CalendarDays />
                  <h3>Solicite seu horário</h3>
                  <p>Informe seus dados, dia e horário de preferência.</p>
                </div>
                <div>
                  <span>03</span>
                  <BadgeCheck />
                  <h3>Aguarde a confirmação</h3>
                  <p>A profissional confirma seu agendamento.</p>
                </div>
              </div>
            </section>
          </main>

          <footer id="contato">
            <Brand />
            <div className="footer-copy">
              <strong>Atendimento com horário marcado</strong>
              <span>
                Entre em contato para tirar dúvidas sobre os procedimentos.
              </span>
            </div>
            <div className="footer-contact">
              <a
                href="https://wa.me/5592985049111"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> WhatsApp
              </a>
              <a href="#" onClick={e => e.preventDefault()}>
                Instagram
              </a>
            </div>
            <small>
              © {new Date().getFullYear()} Elza Thaynara Lash Designer.
              Todos os direitos reservados.
            </small>
          </footer>
        </>
      ) : (
        <Admin
          bookings={bookings}
          setBookings={setBookings}
          setPage={setPage}
        />
      )}

      {notice && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {notice}
          <button onClick={() => setNotice("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {showBooking && selected && (
        <div
          className="modal-backdrop"
          onClick={() => setShowBooking(false)}
        >
          <form
            className="booking-modal"
            onSubmit={saveBooking}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowBooking(false)}
            >
              <X />
            </button>

            <div className="eyebrow">SOLICITAÇÃO DE AGENDAMENTO</div>
            <h2>{selected.name}</h2>
            <p className="modal-sub">
              {selected.variant} · <strong>{money(selected.price)}</strong>
            </p>

            <label>
              Seu nome
              <input
                value={booking.name}
                onChange={e => setBooking({ ...booking, name: e.target.value })}
                placeholder="Digite seu nome"
                required
              />
            </label>

            <label>
              WhatsApp
              <input
                value={booking.phone}
                onChange={e => setBooking({ ...booking, phone: e.target.value })}
                placeholder="(92) 99999-9999"
                required
              />
            </label>

            <div className="form-two">
              <label>
                Data desejada
                <input
                  type="date"
                  min={today}
                  value={booking.date}
                  onChange={e => setBooking({ ...booking, date: e.target.value })}
                  required
                />
              </label>
              <label>
                Horário preferido
                <input
                  type="time"
                  value={booking.time}
                  onChange={e => setBooking({ ...booking, time: e.target.value })}
                  required
                />
              </label>
            </div>

            <label>
              Forma de pagamento
              <select
                value={booking.payment}
                onChange={e => setBooking({ ...booking, payment: e.target.value })}
              >
                <option>Pix</option>
                <option>Cartão</option>
              </select>
            </label>

            <div className="modal-total">
              <span>Valor do procedimento</span>
              <strong>{money(selected.price)}</strong>
            </div>

            <div className="deposit-note">
              <strong>Sinal para reservar: R$ 20,00</strong>
              <span>
                Pagamento do sinal por Pix ou cartão. O restante é pago
                presencialmente. O horário só será confirmado após a aprovação
                do sinal.
              </span>
            </div>

            <button className="gold-btn full" type="submit">
              Solicitar agendamento <ArrowRight size={17} />
            </button>
            <small>
              Protótipo: o pagamento ainda não está integrado. Nenhum horário
              é bloqueado automaticamente.
            </small>
          </form>
        </div>
      )}
    </div>
  );
}

function Admin({ bookings, setBookings, setPage }) {
  const [tab, setTab] = useState("Início");
  const [filter, setFilter] = useState("Este mês");

  const total = bookings.reduce(
    (s, b) => s + (Number(b.price) || 0),
    0
  );

  const nav = [
    ["Início", ChartNoAxesCombined],
    ["Agenda", CalendarDays],
    ["Clientes", Users],
    ["Procedimentos", Scissors],
    ["Financeiro", Wallet],
    ["Relatórios", FileText],
    ["Notificações", Bell],
    ["Configurações", Settings]
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Brand />
        <div className="admin-nav">
          {nav.map(([n, I]) => (
            <button
              key={n}
              className={tab === n ? "selected" : ""}
              onClick={() => setTab(n)}
            >
              <I size={19} />
              {n}
            </button>
          ))}
        </div>
        <div className="sidebar-quote">
          Cuidar de você<br />
          também é amor! ♡
        </div>
        <button className="back-site" onClick={() => setPage("site")}>
          ← Ver site da cliente
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-top">
          <div>
            <span className="hamb">☰</span>
            <strong>Bem-vinda, Elza! ♡</strong>
          </div>
          <div className="admin-profile">
            <Bell size={19} />
            <span className="avatar">E</span>
            Elza Thaynara Lash Designer
            <ChevronDown size={15} />
          </div>
        </div>

        <div className="admin-content">
          <div className="admin-heading">
            <div>
              <div className="eyebrow">PAINEL ADMINISTRATIVO</div>
              <h1>{tab === "Início" ? "Seu espaço, organizado." : tab}</h1>
              <p>Acompanhe seus atendimentos e resultados.</p>
            </div>
            <span className="today-label">
              {new Date().toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric"
              })}
            </span>
          </div>

          <div className="metric-grid">
            <Metric
              icon={CalendarCheck}
              label="Agendamentos recebidos"
              value={bookings.length}
            />
            <Metric
              icon={Users}
              label="Clientes cadastradas"
              value={new Set(bookings.map(b => b.phone)).size}
            />
            <Metric
              icon={Wallet}
              label="Valores solicitados"
              value={money(total)}
            />
            <Metric
              icon={Clock3}
              label="Aguardando confirmação"
              value={bookings.length}
            />
          </div>

          <div className="admin-panels">
            <section className="panel chart-panel">
              <div className="panel-head">
                <h3><ChartNoAxesCombined /> Visão geral</h3>
                <span className="pill">Dados demonstrativos</span>
              </div>
              <div className="fake-chart">
                <div className="chart-y">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                  <span>0</span>
                </div>
                <div className="chart-bars">
                  {[35, 52, 43, 72, 58, 82, 64, 92].map((v, i) => (
                    <div className="bar-wrap" key={i}>
                      <div className="bar" style={{ height: v + "%" }}></div>
                      <small>
                        {["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago"][i]}
                      </small>
                    </div>
                  ))}
                </div>
              </div>
              <small className="muted">
                O gráfico será alimentado pelos pagamentos registrados quando
                o banco de dados estiver conectado.
              </small>
            </section>

            <section className="panel popular-panel">
              <div className="panel-head">
                <h3>✧ Procedimentos</h3>
                <span className="pill">Catálogo</span>
              </div>
              <div className="popular-list">
                <div>
                  <i className="dot pink"></i>
                  Micropigmentação <strong>6 opções</strong>
                </div>
                <div>
                  <i className="dot gold"></i>
                  Extensão de cílios <strong>6 opções</strong>
                </div>
                <div>
                  <i className="dot rose"></i>
                  Sobrancelhas e outros <strong>11 opções</strong>
                </div>
              </div>
              <button
                className="subtle-btn"
                onClick={() => setTab("Procedimentos")}
              >
                Ver catálogo <ArrowRight size={15} />
              </button>
            </section>
          </div>

          <div className="admin-bottom">
            <section className="panel agenda-panel">
              <div className="panel-head">
                <h3><CalendarDays /> Solicitações de agendamento</h3>
                <span className="pill">{bookings.length} recebidas</span>
              </div>

              {bookings.length === 0 ? (
                <div className="empty-state">
                  <CalendarDays size={30} />
                  <strong>Nenhuma solicitação por enquanto</strong>
                  <span>
                    Quando uma cliente solicitar um horário pelo site, ela
                    aparecerá aqui.
                  </span>
                </div>
              ) : (
                bookings.slice(0, 6).map(b => (
                  <div className="booking-row" key={b.id}>
                    <div className="booking-time">{b.time}</div>
                    <div className="booking-detail">
                      <strong>{b.procedure}</strong>
                      <span>{b.name} · {b.date}</span>
                    </div>
                    <div className="booking-price">{money(b.price)}</div>
                    <button
                      className="approve"
                      onClick={() => {
                        const next = bookings.map(x =>
                          x.id === b.id ? { ...x, status: "Confirmado" } : x
                        );
                        setBookings(next);
                        localStorage.setItem(
                          "elza-bookings",
                          JSON.stringify(next)
                        );
                      }}
                    >
                      Aprovar
                    </button>
                  </div>
                ))
              )}
            </section>

            <section className="panel activity-panel">
              <div className="panel-head">
                <h3><Wallet /> Resumo financeiro</h3>
              </div>
              <div className="finance-line">
                <span>Valores solicitados</span>
                <strong>{money(total)}</strong>
              </div>
              <div className="finance-line">
                <span>Pagamentos confirmados</span>
                <strong>
                  {money(
                    bookings
                      .filter(b => b.status === "Confirmado")
                      .reduce((s, b) => s + b.price, 0)
                  )}
                </strong>
              </div>
              <div className="finance-note">
                <span>Lucro estimado</span>
                <strong>—</strong>
                <small>
                  Será calculado após o registro das despesas gerais.
                </small>
              </div>
            </section>
          </div>

          <div className="admin-footnote">
            Prévia funcional · Os dados deste protótipo ficam salvos neste
            navegador. Banco de dados, pagamentos online e login seguro serão
            conectados na próxima etapa.
          </div>
        </div>
      </main>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="metric">
      <div className="metric-icon"><Icon size={21} /></div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
