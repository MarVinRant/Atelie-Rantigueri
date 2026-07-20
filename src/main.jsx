import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const A = '/assets/'
const whatsapp = 'https://wa.me/5511944669660?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.'

const products = [
  ['Festas personalizadas', 'Topo de bolo, centros de mesa, caixas e kits feitos para o seu tema.', 'products.png'],
  ['Memórias em foto', 'Fotos reveladas, 3x4 e polaroids que deixam as suas histórias sempre por perto.', 'polaroid-mdf.png'],
  ['Presentes afetivos', 'Mimos personalizados para transformar uma data especial em uma lembrança única.', 'mimo.png'],
  ['Datas especiais', 'Peças cheias de significado para celebrar quem você ama.', 'avos.png'],
]

const steps = ['Você nos conta sua ideia', 'Criamos a arte personalizada', 'Você aprova cada detalhe', 'Produzimos manualmente', 'Sua lembrança ganha vida']

function Header() {
  return <header className="header"><a className="brand" href="#inicio"><span>Ateliê</span>Rantigueri<i>♥</i></a><nav><a href="#sobre">O ateliê</a><a href="#servicos">Soluções</a><a href="#galeria">Bastidores</a></nav><a className="button small" href={whatsapp} target="_blank" rel="noreferrer">Pedir orçamento <b>↗</b></a></header>
}

function App() {
  return <main id="inicio"><Header />
    <section className="hero">
      <div className="hero-copy reveal"><p className="eyebrow">feito à mão, pensado para você</p><h1>Momentos que viram <em>lembranças</em></h1><p className="lead">Personalizados afetivos para festas, presentes e histórias que merecem ser guardadas para sempre.</p><div className="hero-actions"><a className="button" href={whatsapp} target="_blank" rel="noreferrer">Solicitar orçamento <b>↗</b></a><a className="text-link" href="#servicos">Conhecer nossos trabalhos <span>↓</span></a></div><div className="hero-note"><span>✦</span> Produção artesanal <i></i><span>✦</span> Arte exclusiva <i></i><span>✦</span> Feito com amor</div></div>
      <div className="hero-art" aria-label="Produtos personalizados do Ateliê Rantigueri"><div className="sun"></div><img className="photo photo-one" src={A + 'topo.jpg'} alt="Topo de bolo personalizado" /><img className="photo photo-two" src={A + 'polaroid-mdf.png'} alt="Polaroid personalizada" /><img className="photo photo-three" src={A + 'products.png'} alt="Itens personalizados" /><p className="art-stamp">cada detalhe<br /><em>uma história</em><br />para guardar</p></div>
    </section>
    <section className="intro" id="sobre"><div><p className="eyebrow">bem-vinda ao nosso ateliê</p><h2>Mais do que produtos,<br /><em>criamos afeto.</em></h2></div><p>Em cada laço, recorte e acabamento existe uma intenção: fazer você sentir o carinho de presentear alguém. Aqui, sua ideia ganha forma de um jeito único e cheio de personalidade.</p><a className="round-link" href="#processo">Nossa história <span>↘</span></a></section>
    <section className="services section" id="servicos"><div className="section-head"><div><p className="eyebrow">para celebrar do seu jeito</p><h2>Pequenos detalhes.<br /><em>Grandes memórias.</em></h2></div><p>Escolha uma inspiração e deixe o resto com a gente. Cada encomenda é criada especialmente para o seu momento.</p></div><div className="product-grid">{products.map(([title, copy, img], i) => <article className="product-card" key={title}><div className="product-image"><img src={A + img} alt="" /><span>0{i + 1}</span></div><div><h3>{title}</h3><p>{copy}</p><a href={whatsapp} target="_blank" rel="noreferrer">Quero personalizar <b>→</b></a></div></article>)}</div></section>
    <section className="process section" id="processo"><div className="process-intro"><p className="eyebrow">leve, simples e feito com cuidado</p><h2>Sua ideia passa por<br /><em>muitas mãos carinhosas.</em></h2><p>Do primeiro “eu imaginei assim” até a entrega, você acompanha cada etapa.</p></div><ol>{steps.map((step, i) => <li key={step}><strong>0{i + 1}</strong><span>{step}</span></li>)}</ol></section>
    <section className="reels section" id="galeria"><div className="section-head"><div><p className="eyebrow">um pedacinho da nossa rotina</p><h2>Por trás de cada<br /><em>lembrança.</em></h2></div><a className="text-link" href="https://www.instagram.com/atelierantigueri?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer">Ver no Instagram <span>↗</span></a></div>
      <div className="reel-grid">

        <video autoPlay muted loop playsInline>
          <source src={A + 'atelier-1.mp4'} type="video/mp4" />
        </video>

        <img src={A + 'bastidores.jpg'} alt="Bastidores do ateliê" />

        <video autoPlay muted loop playsInline>
          <source src={A + 'atelier-2.mp4'} type="video/mp4" />
        </video>

        <img src={A + 'polaroid-ima.png'} alt="Polaroids com ímã" />

      </div>

      <p className="reels-caption">
        Acompanhe os bastidores, novidades e muitos personalizados feitos com amor.
        <a href="https://www.instagram.com/atelierantigueri?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
          @atelie.rantigueri ↗
        </a>
      </p>

    </section>
    <section className="reasons section"><div className="reasons-image"><img src={A + 'mimo.png'} alt="Mimo personalizado com bombom" /></div><div className="reason-copy"><p className="eyebrow">o que torna tudo especial</p><h2>Feito com atenção<br /><em>a cada detalhe.</em></h2><div className="reason-list"><p><b>✦</b><span><strong>Produção artesanal</strong>Seu pedido é preparado com tempo, cuidado e muito carinho.</span></p><p><b>✦</b><span><strong>Personalização de verdade</strong>Seu tema, suas cores e o seu momento em cada peça.</span></p><p><b>✦</b><span><strong>Qualidade que fica</strong>Materiais selecionados e acabamento caprichado para guardar.</span></p></div></div></section>
    <section className="occasions section"><p className="eyebrow">há sempre uma boa razão para celebrar</p><h2>Momentos para <em>guardar no coração.</em></h2><div>{['Aniversários', 'Casamentos', 'Dia dos Pais', 'Dia dos Avós', 'Natal', 'Formaturas'].map(x => <span key={x}>{x}<b>✦</b></span>)}</div></section>
    <section className="cta"><div><p className="eyebrow">vamos criar juntas?</p><h2>Cada detalhe guarda<br /><em>uma história.</em></h2><p>Conte para a gente o que você imaginou. Vamos transformar a sua ideia em uma lembrança inesquecível.</p><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp <b>↗</b></a></div><img src={A + 'polaroid-ima.png'} alt="Polaroid com ímã personalizada" /></section>
    <footer><a className="brand" href="#inicio"><span>Ateliê</span>Rantigueri<i>♥</i></a><p>Personalizados feitos com amor, para momentos inesquecíveis.</p><a href="https://www.instagram.com/atelierantigueri?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer">Instagram ↗</a></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
