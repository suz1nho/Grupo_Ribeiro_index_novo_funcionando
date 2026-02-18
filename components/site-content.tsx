"use client"

import { useEffect } from "react"

const siteHTML = `
  <!-- ========== NAVBAR ========== -->
  <header class="navbar" id="navbar">
    <nav class="navbar-inner">
      <a href="#inicio" class="navbar-logo">
        <img src="/images/logo.png" alt="Grupo Ribeiro Representacoes">
        <div class="navbar-logo-text">
          <span class="navbar-logo-name">GRUPO RIBEIRO</span><br>
          <span class="navbar-logo-sub">REPRESENTAÇÕES</span>
        </div>
      </a>
      <div class="navbar-links">
        <a href="#inicio">Início</a>
        <a href="#consorcios">Consórcios</a>
        <a href="#vantagens">Vantagens</a>
        <a href="#como-funciona">Como Funciona</a>
        <a href="#depoimentos">Depoimentos</a>
        <a href="#contato">Agendamento</a>
      </div>
      <div class="navbar-cta-wrap">
        <a href="#contato" class="navbar-cta animate-pulse-gold">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          Agendar Consultoria
        </a>
      </div>
      <button class="mobile-toggle" id="mobileToggle" aria-label="Abrir menu">&#9776;</button>
    </nav>
    <div class="mobile-menu" id="mobileMenu">
      <a href="#inicio">Inicio</a>
      <a href="#consorcios">Consorcios</a>
      <a href="#vantagens">Vantagens</a>
      <a href="#como-funciona">Como Funciona</a>
      <a href="#depoimentos">Depoimentos</a>
      <a href="#contato">Agendamento</a>
      <a href="#contato" class="mobile-menu-cta">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        Agendar Consultoria
      </a>
    </div>
  </header>

  <!-- ========== HERO ========== -->
  <section class="hero" id="inicio">
    <div class="hero-bg active" data-slide="0"><img src="/images/hero-bg.jpg" alt=""></div>
    <div class="hero-bg" data-slide="1"><img src="/images/consorcio-auto.jpg" alt=""></div>
    <div class="hero-bg" data-slide="2"><img src="/images/consorcio-imovel.jpg" alt=""></div>
    <div class="hero-bg" data-slide="3"><img src="/images/consorcio-moto.jpg" alt=""></div>
    <div class="hero-overlay-1"></div>
    <div class="hero-overlay-2"></div>
    <div class="hero-deco hero-deco-1 animate-float"></div>
    <div class="hero-deco hero-deco-2 animate-float-delay"></div>

    <div class="hero-content">
      <div class="hero-grid">
        <div class="hero-left">
          <div class="hero-badge">
            <span class="hero-badge-dot animate-pulse"></span>
            <span class="hero-badge-text">Consórcio sem juros</span>
          </div>
          <h1 class="hero-headline">
            <span class="hero-headline-item active" data-slide="0">Realize seus sonhos sem <span class="gold">juros</span></span>
            <span class="hero-headline-item" data-slide="1">Seu carro novo está mais <span class="gold">perto</span></span>
            <span class="hero-headline-item" data-slide="2">A casa própria ao seu <span class="gold">alcance</span></span>
            <span class="hero-headline-item" data-slide="3">Invista no seu <span class="gold">futuro</span> hoje</span>
          </h1>
          <p class="hero-desc">
            Com o Grupo Ribeiro, você conquista seus bens com parcelas que cabem no seu bolso.
            Consórcio de automóveis, imóveis, motos e veículos pesados.
          </p>
          <div class="hero-buttons">
            <a href="#contato" class="hero-btn-primary">
              Agende sua Consultoria
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="#como-funciona" class="hero-btn-secondary">Como Funciona</a>
          </div>
          <div class="hero-stats">
            <div>
              <div class="hero-stat-value">+500 mil</div>
              <div class="hero-stat-label">Clientes Satisfeitos</div>
            </div>
            <div class="hero-stat-divider"></div>
            <div>
              <div class="hero-stat-value">50 anos</div>
              <div class="hero-stat-label">No Mercado</div>
            </div>
            <div class="hero-stat-divider"></div>
            <div>
              <div class="hero-stat-value">0%</div>
              <div class="hero-stat-label">De Juros</div>
            </div>
          </div>
        </div>
        <div class="hero-right">
          <div style="position:relative">
            <div class="hero-right-glow"></div>
            <div class="hero-cards">
              <div class="hero-card animate-float">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
                <div class="hero-card-title">Segurança Total</div>
                <div class="hero-card-desc">Garantido por lei</div>
              </div>
              <div class="hero-card animate-float-delay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                <div class="hero-card-title">Sem Juros</div>
                <div class="hero-card-desc">Apenas taxa admin</div>
              </div>
              <div class="hero-card animate-float">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <div class="hero-card-title">Planos Flexíveis</div>
                <div class="hero-card-desc">Até 200 meses</div>
              </div>
              <div class="hero-card animate-float-delay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                <div class="hero-card-title">Contemplação</div>
                <div class="hero-card-desc">Por lance ou sorteio</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-indicators">
      <button class="hero-indicator active" data-slide="0" aria-label="Slide 1"></button>
      <button class="hero-indicator" data-slide="1" aria-label="Slide 2"></button>
      <button class="hero-indicator" data-slide="2" aria-label="Slide 3"></button>
      <button class="hero-indicator" data-slide="3" aria-label="Slide 4"></button>
    </div>

    <div class="hero-scroll-indicator animate-bounce">
      <div class="hero-scroll-mouse">
        <div class="hero-scroll-dot animate-pulse"></div>
      </div>
    </div>
  </section>

  <!-- ========== TICKER / BRANDS ========== -->
  <div class="ticker">
    <div class="ticker-label">Todas as marcas disponíveis para o seu consórcio</div>
    <div class="ticker-track" id="tickerTrack"></div>
  </div>

  <!-- ========== CAROUSEL ========== -->
  <section class="carousel section-padding" id="consorcios">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Nossos Produtos</span>
        <h2 class="section-title font-serif text-balance">Escolha o consórcio ideal para você</h2>
        <p class="section-desc">Opções para todos os objetivos. Sem juros e com total transparência.</p>
      </div>
      <div class="carousel-wrap" style="position:relative">
        <div class="carousel-inner">
          <div class="carousel-image" id="carouselImages"></div>
          <div class="carousel-content" id="carouselContent"></div>
        </div>
        <div class="carousel-nav">
          <button class="carousel-nav-btn" id="carouselPrev" aria-label="Slide anterior">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div class="carousel-dots" id="carouselDots"></div>
          <button class="carousel-nav-btn" id="carouselNext" aria-label="Proximo slide">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== BENEFITS ========== -->
  <section class="benefits section-padding" id="vantagens">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Por que escolher consórcio</span>
        <h2 class="section-title font-serif text-balance">Vantagens que fazem a diferença</h2>
        <p class="section-desc">O consórcio é a forma mais inteligente de conquistar seus bens. Sem juros, sem burocracia e com total segurança.</p>
      </div>
      <div class="benefits-grid" id="benefitsGrid"></div>
    </div>
  </section>

  <!-- ========== PARALLAX ========== -->
  <section class="parallax" id="parallaxSection">
    <div class="parallax-bg" id="parallaxBg"><img src="/images/parallax-bg.jpg" alt="Crescimento financeiro"></div>
    <div class="parallax-overlay"></div>
    <div class="parallax-content hidden-scale">
      <h2 class="parallax-title font-serif text-balance">
        Mais de <span class="gold">R$ 50 milhões</span> em créditos contemplados para nossos clientes
      </h2>
      <p class="parallax-desc">
        Confiança, transparência e resultados. Há mais de 50 anos realizando sonhos por todo o Brasil,
        com mais de 500 mil clientes satisfeitos.
      </p>
      <a href="#contato" class="parallax-cta">
        Comece Agora
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
    </div>
  </section>

  <!-- ========== HOW IT WORKS ========== -->
  <section class="how-it-works section-padding" id="como-funciona">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:5rem">
        <span class="section-label">Passo a passo</span>
        <h2 class="section-title font-serif text-balance">Como funciona o consórcio</h2>
        <p class="section-desc" style="font-size:1.125rem">Simples, transparente e sem surpresas. Entenda cada etapa do processo em 4 passos.</p>
      </div>
      <div class="steps-grid" id="stepsGrid"></div>
      <div class="steps-cta hidden-up">
        <a href="#contato">
          Quero Começar Agora
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </section>

  <!-- ========== TRUST SECTION ========== -->
  <section class="trust section-padding">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Nossa Trajetória</span>
        <h2 class="section-title font-serif text-balance">Quem confia, <span style="color:var(--gold)">recomenda</span></h2>
        <p class="section-desc">São mais de 50 anos de história construida com dedicação, confiança e resultados reais para centenas de milhares de famílias brasileiras.</p>
      </div>
      <div class="trust-stats-grid" id="trustStatsGrid"></div>
      <div class="trust-reasons hidden-up">
        <div class="trust-reasons-grid" id="trustReasonsGrid"></div>
      </div>
    </div>
  </section>

  <!-- ========== TESTIMONIALS ========== -->
  <section class="testimonials section-padding" id="depoimentos">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Depoimentos</span>
        <h2 class="section-title font-serif text-balance">Quem confia, recomenda</h2>
        <p class="section-desc">Mais de 500 mil clientes já realizaram seus sonhos com o Grupo Ribeiro. Veja o que eles dizem.</p>
      </div>
      <div class="testimonials-grid" id="testimonialsGrid"></div>
      <div class="testimonial-pagination" id="testimonialPagination"></div>
      <div class="testimonials-stats hidden-up" id="testimonialsStats"></div>
    </div>
  </section>

  <!-- ========== CTA SECTION ========== -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-card hidden-scale">
        <div class="cta-bg">
          <img src="/images/family-happy.jpg" alt="Familia feliz">
          <div class="cta-bg-overlay"></div>
        </div>
        <div class="cta-content">
          <div class="cta-badge">
            <span class="cta-badge-dot animate-pulse"></span>
            <span class="cta-badge-text">Agendamento Online</span>
          </div>
          <h2 class="cta-title font-serif text-balance">
            Não deixe seus sonhos para <span class="gold">amanhã</span>
          </h2>
          <p class="cta-desc">Agende agora uma consultoria gratuita com um de nossos especialistas e descubra a melhor opção de consórcio para você.</p>
          <a href="#contato" class="cta-btn">
            Agendar Consultoria Gratuita
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== FAQ ========== -->
  <section class="faq section-padding">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Duvidas Frequentes</span>
        <h2 class="section-title font-serif text-balance">Tudo o que você precisa saber</h2>
      </div>
      <div class="faq-list" id="faqList"></div>
    </div>
  </section>

  <!-- ========== CONTACT / SCHEDULING ========== -->
  <section class="contact section-padding" id="contato">
    <div class="container">
      <div class="hidden-up" style="text-align:center;margin-bottom:4rem">
        <span class="section-label">Agendamento</span>
        <h2 class="section-title font-serif text-balance">Pronto para <span style="color:var(--gold)">comecar</span>?</h2>
        <p class="section-desc">Agende sua consultoria gratuita diretamente pelo site. Escolha a data e horário que melhor funcionam para você.</p>
      </div>
      <div class="contact-grid">
        <div class="contact-sidebar hidden-left">
          <div class="credit-analysis-card">
            <div class="credit-analysis-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <p class="credit-analysis-text">Faça a sua análise de crédito 100% gratuito</p>
            <a href="#analise-credito" class="credit-analysis-btn">Análise de Crédito</a>
          </div>
          <div id="contactSidebar"></div>
        </div>
        <div class="hidden-right">
          <div class="schedule-widget" id="scheduleWidget"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== FOOTER ========== -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.5rem">
            <img src="/images/logo.png" alt="Grupo Ribeiro" width="40" height="40" style="border-radius:0.5rem">
            <div>
              <span class="footer-brand-name">GRUPO RIBEIRO</span><br>
              <span class="footer-brand-sub">REPRESENTAÇÕES</span>
            </div>
          </div>
          <p class="footer-brand-desc">Há mais de 50 anos realizando sonhos com consórcio. Mais de 500 mil clientes satisfeitos em todo o Brasil.</p>
          <div class="footer-social">
            <a href="https://www.instagram.com/ribeiro_representacoes_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram Grupo Ribeiro">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h3 class="footer-title">Produtos</h3>
          <div class="footer-links">
            <a href="#consorcios">Consórcio de Automóveis</a>
            <a href="#consorcios">Consórcio de Imóveis</a>
            <a href="#consorcios">Consórcio de Motos</a>
            <a href="#consorcios">Veículos Pesados</a>
          </div>
        </div>
        <div>
          <h3 class="footer-title">Empresa</h3>
          <div class="footer-links">
            <a href="#vantagens">Sobre nós</a>
            <a href="#como-funciona">Como Funciona</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato">Contato</a>
          </div>
        </div>
        <div>
          <h3 class="footer-title">Contato</h3>
          <div class="footer-contact-list">
            <div class="footer-contact-item has-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <a href="https://maps.app.goo.gl/qh2Z96uGJdQC7GSz6" target="_blank" rel="noopener noreferrer">Ver no Google Maps</a>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:+5564994930560">+55 64 9949-3560</a>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <a href="mailto:gruporibeirorepresentacoess@gmail.com">gruporibeirorepresentacoess@gmail.com</a>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <a href="https://www.instagram.com/ribeiro_representacoes_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">@ribeiro_representacoes_</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom container">
      <p>&copy; 2026 Grupo Ribeiro Representacoes. Todos os direitos reservados.</p>
      <p>Consorcio regulamentado pelo Banco Central do Brasil</p>
    </div>
  </footer>

  <!-- ========== SCROLL TO TOP ========== -->
  <button class="scroll-top" id="scrollTop" aria-label="Voltar ao topo">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
  </button>
`

export default function SiteContent() {
  useEffect(() => {
    // Load the site CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "/site/style.css"
    document.head.appendChild(link)

    // Load Google Fonts
    const fontsLink = document.createElement("link")
    fontsLink.rel = "stylesheet"
    fontsLink.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Raleway:wght@300;400;500;600;700;800;900&display=swap"
    document.head.appendChild(fontsLink)

    // Load the site JS
    const script = document.createElement("script")
    script.src = "/site/script.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.head.removeChild(link)
      document.head.removeChild(fontsLink)
      if (script.parentNode) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: siteHTML }} />
}
