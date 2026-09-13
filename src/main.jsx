import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Briefcase, Check, ChevronDown, Construction, CreditCard, Lightbulb, Mail, MapPin, Menu, Phone, Send, X, ZoomIn } from 'lucide-react'
import './styles.css'

const facts = [
  { value: '1 200', unit: 'm³', label: 'Capacité de stockage\nbutane' },
  { value: '1 200', unit: 'j', label: 'Délai de livraison\nGrand Lomé' },
  { value: '24h', unit: '', label: 'Réponse devis\ngarantie' },
]
const uses = ['Cuisine domestique (revendeurs bouteilles)', 'Chauffage résidentiel', 'Restaurants et hôtellerie', 'Artisanat et petite industrie']
const zones = ['Grand Lomé & Périphérie — Livraisons quotidiennes', 'Région Maritime — Livraisons hebdomadaires', 'Intérieur Togo — Plateaux · Centrale · Kara · Savanes — sur commande', 'Export Sous-Région — Ghana · Bénin · Burkina Faso — accord contractuel']

const IMG = {
  heroFacility: 'https://images.unsplash.com/photo-1565610222536-ef125c59da2e',
  butaneStore: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83',
  cylinderRows: 'https://images.unsplash.com/photo-1759044271138-6d2c871dd8ef',
  streetDelivery: 'https://images.unsplash.com/photo-1772266870513-a72c931af033',
  cageTanks: 'https://images.unsplash.com/photo-1764231502962-a246b3fca4e3',
  seaDepot: 'https://images.unsplash.com/photo-1784915478051-0ea1342a00bc',
  cylindersChained: 'https://images.unsplash.com/photo-1771077800818-56c3b616cca5',
  gasFlame: 'https://images.unsplash.com/photo-1777823703825-52c932765ac8',
  fieldWorker: 'https://images.unsplash.com/photo-1730584474428-83f3cfc20a73',
  refinery: 'https://images.unsplash.com/photo-1786532852011-443cba5dc9fe',
}
const bg = (url, w = 1600) => `url("${url}?auto=format&fit=crop&w=${w}&q=80")`

const news = [
  {
    slug: 'ouverture-depot-gpl-lome', meta: 'Janvier 2025 · Actualité', image: IMG.seaDepot,
    title: 'Ouverture officielle du dépôt GPL PLS à Lomé',
    desc: "PLS inaugure son dépôt de stockage de propane et butane, renforçant l'offre GPL au Togo.",
    body: [
      "Power & Liquids Storage (PLS) a procédé à l'inauguration officielle de son dépôt de stockage de gaz de pétrole liquéfié (GPL) à Lomé, une étape majeure dans le renforcement de l'offre énergétique au Togo.",
      "Conçu selon les normes internationales API 2510 et EN 13645, le dépôt dispose d'une capacité de stockage de 1 200 m³ dédiée au butane, avec des installations de surveillance HSE de dernière génération.",
      "Cette ouverture permet à PLS de sécuriser l'approvisionnement des revendeurs et distributeurs de bouteilles de gaz sur le Grand Lomé, avec des livraisons quotidiennes, avant une extension progressive vers l'intérieur du pays.",
    ],
  },
  {
    slug: 'formation-hse-equipe', meta: 'Février 2025 · Sécurité', image: IMG.fieldWorker,
    title: 'Formation HSE : notre équipe renforce ses compétences',
    desc: 'Retour sur la session de formation annuelle HSE du personnel du dépôt PLS.',
    body: [
      "Chaque année, l'ensemble du personnel du dépôt PLS suit une session de formation HSE (Hygiène, Sécurité, Environnement) portant sur la manipulation du GPL, la prévention des fuites et les procédures d'intervention d'urgence.",
      "Cette formation couvre notamment l'utilisation des capteurs de gaz, le contrôle de pression sur les cuves et le protocole en quatre étapes : détection, confinement, intervention, rapport.",
      'Objectif affiché : zéro accident, zéro fuite, zéro incident environnemental sur l’ensemble des opérations du dépôt.',
    ],
  },
  {
    slug: 'extension-zone-plateaux', meta: 'Mars 2025 · Distribution', image: IMG.streetDelivery,
    title: 'PLS étend sa zone de distribution dans la région des Plateaux',
    desc: 'Nouveaux corridors de livraison GPL ouverts dans la région des Plateaux et vers l’intérieur du Togo.',
    body: [
      'PLS annonce l’ouverture de nouveaux corridors de livraison de GPL vers la région des Plateaux, renforçant sa présence au-delà du Grand Lomé et de la Région Maritime.',
      'Cette extension s’inscrit dans la stratégie de PLS de desservir l’ensemble du territoire togolais, avec des livraisons programmées vers les Plateaux, la région Centrale, Kara et les Savanes selon la demande.',
      'Les revendeurs et distributeurs de ces zones peuvent désormais passer commande directement auprès de l’équipe commerciale de PLS.',
    ],
  },
  {
    slug: 'propane-ou-butane-choisir', meta: 'Avril 2025 · Produits', image: IMG.gasFlame,
    title: 'Propane ou butane : comment choisir pour votre activité ?',
    desc: 'Guide pratique pour choisir le bon gaz selon votre usage : industriel, commercial ou domestique.',
    body: [
      'Le choix entre propane et butane dépend principalement de l’usage : le butane, plus économique, convient parfaitement à la consommation domestique et aux petits commerces, tandis que le propane s’adapte mieux aux usages industriels et aux environnements soumis à de basses températures.',
      'Le butane présente une pression de vapeur plus basse et une évaporation moins performante sous 0°C, ce qui le rend particulièrement adapté à un usage en intérieur dans des conditions climatiques tempérées comme celles du Togo.',
      'L’équipe commerciale de PLS accompagne chaque client dans le choix du produit et du volume adaptés à son activité.',
    ],
  },
  {
    slug: 'accord-sonabhy', meta: 'Mai 2025 · Partenariat', image: IMG.cylinderRows,
    title: 'PLS signe un accord de distribution avec SONABHY',
    desc: "Nouveau partenariat stratégique pour renforcer l'approvisionnement en GPL dans la sous-région ouest-africaine.",
    body: [
      'PLS a conclu un accord de distribution stratégique avec la SONABHY (Société Nationale Burkinabè des Hydrocarbures), afin de renforcer l’approvisionnement en GPL dans la sous-région ouest-africaine.',
      'Ce partenariat permet d’optimiser les flux logistiques entre le dépôt de Lomé et les marchés voisins, dans le cadre des accords contractuels d’export encadrant les livraisons vers le Burkina Faso.',
      'Il illustre la volonté de PLS de consolider sa position de fournisseur GPL de référence en Afrique de l’Ouest.',
    ],
  },
  {
    slug: 'export-butane-benin', meta: 'Mai 2025 · Distribution', image: IMG.cageTanks,
    title: 'Premier export de butane vers le Bénin : une étape clé pour PLS',
    desc: "PLS franchit une nouvelle étape avec son premier contrat d'exportation de butane vers le marché béninois.",
    body: [
      'PLS a réalisé son premier contrat d’exportation de butane vers le marché béninois, une étape importante dans le développement de ses activités à l’export.',
      'Cette opération s’inscrit dans le cadre des accords contractuels encadrant les livraisons vers les pays voisins du Togo : Ghana, Bénin et Burkina Faso.',
      'PLS entend poursuivre le développement de ces corridors d’export sous-région, en s’appuyant sur l’infrastructure et l’expertise du groupe PGS.',
    ],
  },
]
const routes = [
  { href: '#/', label: 'Accueil' },
  { href: '#/a-propos', label: 'À propos' },
  { href: '#/services', label: 'Nos services' },
  { href: '#/actualites', label: 'Actualités' },
  { href: '#/bon-plan', label: 'Bon plan' },
  {
    href: '#/carriere', label: 'Carrière', children: [
      { href: '#/carriere/offres', label: 'Offres d’emploi' },
      { href: '#/carriere/candidature-spontanee', label: 'Candidature spontanée' },
    ],
  },
  { href: '#/contact', label: 'Contact' },
]
const jobs = [
  { title: 'Opérateur de dépôt GPL', type: 'CDI · Temps plein', location: 'Lomé, Togo', desc: 'Vous assurez la manipulation des équipements de stockage et supervisez les opérations de chargement et déchargement du butane en toute sécurité.' },
  { title: 'Technicien HSE / Sécurité industrielle', type: 'CDI · Temps plein', location: 'Lomé, Togo', desc: 'Vous veillez à l’application des normes HSE sur le dépôt, réalisez les inspections de sécurité et formez les équipes aux procédures d’urgence.' },
  { title: 'Chauffeur poids lourd (matières dangereuses)', type: 'CDI · Temps plein', location: 'Grand Lomé & Région Maritime', desc: 'Vous assurez le transport du GPL vers nos clients dans le respect des règles de sécurité. Certification ADR ou équivalente exigée.' },
  { title: 'Commercial / Chargé de clientèle', type: 'CDI · Temps plein', location: 'Lomé, Togo', desc: 'Vous développez et fidélisez le portefeuille de clients industriels, commerciaux et distributeurs GPL de PLS.' },
  { title: 'Comptable / Administratif', type: 'CDI · Temps plein', location: 'Lomé, Togo', desc: 'Vous gérez la comptabilité générale, le suivi administratif et les obligations fiscales du dépôt.' },
  { title: 'Ingénieur génie chimique / mécanique', type: 'CDI · Temps plein', location: 'Lomé, Togo', desc: 'Vous assurez le suivi technique des installations et la maintenance préventive des équipements de stockage GPL.' },
]
const zencardOffers = [
  { title: 'ZenCard — Offre Spéciale', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub2.jpg' },
  { title: 'ZenCard — Promotion Exclusive', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub3.jpg' },
  { title: 'ZenCard — Bon Plan #5', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub5.jpg' },
  { title: 'ZenCard — Bon Plan #6', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub6.jpg' },
  { title: 'ZenCard — Bon Plan #7', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub7.jpg' },
  { title: 'ZenCard — Édition Spéciale', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub5b.jpg' },
  { title: 'ZenCard — Offre Limitée', image: 'https://kapiconsult.tg/storage/kapi/zencard_pub6b.jpg' },
  { title: 'ZenCard — Le Produit', image: 'https://kapiconsult.tg/storage/kapi/zencard_product.jpg' },
]

function Header({ route, menuOpen, setMenuOpen }) {
  return <header className="topbar">
    <a className="brand" href="#/" onClick={() => setMenuOpen(false)} aria-label="PLS accueil"><span className="brand-mark">P</span><span><strong>PLS</strong><small>POWER & LIQUIDS STORAGE</small></span></a>
    <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Navigation principale">
      {routes.map((r) => r.children
        ? <div className="nav-drop-group" key={r.href}>
          <a className={route.startsWith(r.href) ? 'active' : ''} href={r.href} onClick={() => setMenuOpen(false)}>{r.label} <ChevronDown size={13} /></a>
          <div className="dropdown-menu">
            {r.children.map((c) => <a className={route === c.href ? 'active' : ''} href={c.href} onClick={() => setMenuOpen(false)} key={c.href}>{c.label}</a>)}
          </div>
        </div>
        : <a className={route === r.href || route.startsWith(r.href + '/') ? 'active' : ''} href={r.href} onClick={() => setMenuOpen(false)} key={r.href}>{r.label}</a>)}
      <a className="nav-cta" href="#/contact" onClick={() => setMenuOpen(false)}>Demander un devis <ArrowUpRight size={16} /></a>
    </nav>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
  </header>
}
function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <a className="brand" href="#/"><span className="brand-mark">P</span><span><strong>PLS</strong><small>POWER & LIQUIDS STORAGE</small></span></a>
        <p className="footer-tagline">Nous stockons l’énergie de la sous-région</p>
        <p>Filiale GPL de Power & Gas Storage SA (PGS). Stockage et distribution de propane et butane au Togo, au Bénin, au Burkina Faso et au Niger.</p>
      </div>
      <div className="footer-col">
        <h4>Navigation</h4>
        <a href="#/a-propos">À propos</a>
        <a href="#/services">Nos services</a>
        <a href="#/actualites">Actualités</a>
        <a href="#/bon-plan">Bon plan</a>
        <a href="#/contact">Contact</a>
      </div>
      <div className="footer-col">
        <h4>Carrière</h4>
        <a href="#/carriere/offres">Offres d’emploi</a>
        <a href="#/carriere/candidature-spontanee">Candidature spontanée</a>
        <a href="#/bon-plan/voir-dossier">Appels d’offres</a>
      </div>
      <div className="footer-col">
        <h4>Contact</h4>
        <p><MapPin size={15} /> [Adresse du dépôt], Lomé, Togo</p>
        <p><Phone size={15} /> +228 [numéro PLS]</p>
        <p><Phone size={15} /> +228 [numéro WhatsApp]</p>
        <p><Mail size={15} /> commercial@pls.tg</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© 2025 Power & Liquids Storage — Filiale PGS — Lomé, Togo</span>
      <a href="#/" className="back-top">Retour en haut <ChevronDown size={15} /></a>
    </div>
  </footer>
}
function Facts() { return <section className="facts container" aria-label="Chiffres clés">{facts.map((fact) => <div className="fact" key={fact.label}><div className="fact-number">{fact.value}<sup>{fact.unit}</sup></div><p>{fact.label.split('\n').map((line) => <span key={line}>{line}</span>)}</p></div>)}</section> }
function ProductCard() { return <div className="product-main"><div className="product-visual"><div className="product-image" /><div className="product-tag">C<sub>4</sub>H<sub>10</sub><span>Butane</span></div></div><div className="product-copy"><p className="kicker">01 / Stockage et distribution</p><h3>Butane</h3><p>PLS stocke et distribue du butane destiné principalement aux revendeurs et distributeurs de bouteilles GPL pour la consommation domestique.</p><ul>{uses.map((use) => <li key={use}><Check size={15} />{use}</li>)}</ul><a className="text-link" href="#/contact">Devis butane <ArrowUpRight size={16} /></a></div></div> }
function OrderProcess() { return <div className="steps"><div><b>01</b><strong>Contactez-nous</strong><span>Remplissez le formulaire de devis ou appelez. Précisez produit, volume et fréquence.</span></div><div><b>02</b><strong>Étude du besoin</strong><span>Notre équipe étudie votre demande et vous propose une offre dans les 24 heures.</span></div><div><b>03</b><strong>Signature contrat</strong><span>Validation des termes et définition du planning de livraison.</span></div><div><b>04</b><strong>Livraison & Suivi</strong><span>Livraisons selon planning convenu. Suivi qualité et interlocuteur dédié.</span></div></div> }
function PageIntro({ eyebrow, title, image, children }) { return <section className="page-intro">{image ? <div className="page-intro-image" style={{ backgroundImage: bg(image, 1900) }} /> : null}<div className="page-intro-overlay" /><div className="container"><p className="eyebrow light"><span /> {eyebrow}</p><h1>{title}</h1><p className="page-intro-copy">{children}</p></div></section> }
function MediaBand({ image, caption }) { return <section className="media-band"><div className="media-band-img" style={{ backgroundImage: bg(image, 1900) }} /><div className="container"><p><span /> {caption}</p></div></section> }
function NewsGrid({ items = news }) { return <div className="news-grid">{items.map((n) => <article key={n.slug}>{n.image ? <div className="news-thumb" style={{ backgroundImage: bg(n.image, 800) }} /> : null}<div className="news-body"><small>{n.meta}</small><h3>{n.title}</h3><p>{n.desc}</p><a href={`#/actualites/${n.slug}`}>Lire l’article <ArrowUpRight size={14} /></a></div></article>)}</div> }
function NewsPage() { return <><PageIntro eyebrow="Actualités PLS" image={IMG.gasFlame} title={<>Actualités <em>PLS.</em></>}>Sécurité, distribution, partenariats : suivez les temps forts du dépôt PLS.</PageIntro><section className="section container"><NewsGrid /></section></> }
function NewsArticlePage({ slug }) {
  const article = news.find((n) => n.slug === slug)
  if (!article) return <NewsPage />
  const others = news.filter((n) => n.slug !== slug).slice(0, 3)
  return <>
    <PageIntro eyebrow={article.meta} image={article.image} title={article.title}>{article.desc}</PageIntro>
    <section className="section container article-page">
      <div className="article-body">
        {article.body.map((p) => <p key={p}>{p}</p>)}
      </div>
      <a className="text-link" href="#/actualites">Toutes les actualités <ArrowUpRight size={16} /></a>
    </section>
    <section className="section container">
      <div className="partners-heading"><div><p className="eyebrow"><span /> À lire aussi</p><h2>Autres<br /><em>actualités.</em></h2></div></div>
      <NewsGrid items={others} />
    </section>
  </>
}
function QuoteForm() { return <form className="quote-form" action="mailto:commercial@pls.tg" method="post" encType="text/plain"><label>NOMS *<input name="NOMS" placeholder="Prénom Nom" required /></label><label>E-MAIL *<input type="email" name="E-MAIL" placeholder="email@societe.com" required /></label><label>SOCIÉTÉ *<input name="SOCIETE" placeholder="Votre entreprise" required /></label><label>TÉLÉPHONE *<input name="TELEPHONE" placeholder="+228 00 00 00 00" required /></label><fieldset><legend>PRODUIT SOUHAITÉ *</legend><label><input type="radio" name="PRODUIT" value="BUTANE" required /> BUTANE</label><label><input type="radio" name="PRODUIT" value="PROPANE" /> PROPANE</label><label><input type="radio" name="PRODUIT" value="LES DEUX" /> LES DEUX</label></fieldset><label>VOLUME ESTIMÉ *<select name="VOLUME" required><option value="">Sélectionner</option><option>Moins de 10 m³</option><option>10-50 m³</option><option>50-200 m³</option><option>Plus de 200 m³</option></select></label><label>FRÉQUENCE *<select name="FREQUENCE" required><option value="">Sélectionner</option><option>Hebdomadaire</option><option>Bimensuelle</option><option>Mensuelle</option><option>Trimestrielle</option><option>Ponctuelle</option></select></label><label>ZONE DE LIVRAISON *<select name="ZONE" required><option>Grand Lomé</option><option>Région Maritime</option><option>Intérieur du Togo</option><option>Export sous région</option></select></label><label>MESSAGE COMPLÉMENTAIRE *<textarea name="MESSAGE" placeholder="Précisez vos besoins spécifiques, délais, contraintes logistiques ..." required /></label><button className="button button-primary" type="submit">Envoyer ma demande de devis <ArrowUpRight size={17} /></button></form> }
const faqs = [['Comment commander du propane ou du butane chez PLS ?', 'Remplissez notre formulaire de devis en ligne ou appelez directement notre équipe commerciale. Précisez le produit souhaité (propane ou butane), le volume estimé et la fréquence de livraison. Nous vous proposons une offre dans les 24 heures.'], ['Quels sont les volumes minimaux de commande ?', '[Insérer ici les volumes minimaux pour le propane et le butane selon vos conditions commerciales.]'], ['Livrez-vous en dehors de Lomé ?', "Oui, PLS dessert l'ensemble du territoire togolais (Région Maritime, Plateaux, Centrale, Kara, Savanes) et peut exporter vers les pays voisins (Ghana, Bénin, Burkina Faso) dans le cadre d'accords contractuels."], ['Comment est garantie la qualité des produits ?', "Tous nos produits font l'objet de contrôles qualité systématiques à la réception et avant chaque livraison. Nos installations sont certifiées selon les normes API 2510 et EN 13645."], ["Proposez-vous des contrats d'approvisionnement à long terme ?", 'Oui, PLS propose des contrats d’approvisionnement sur 6 mois, 1 an ou 3 ans avec des tarifs préférentiels pour les volumes engagés. Contactez notre équipe commerciale pour une proposition personnalisée.'], ['PLS est-elle affiliée à PGS ?', "Oui, Power & Liquids Storage (PLS) est la filiale GPL de Power & Gas Storage SA (PGS). Cette appartenance au groupe nous permet de bénéficier d'une infrastructure industrielle de premier plan et d'une expertise solide dans le secteur énergétique régional."], ['Quelles certifications possède le dépôt PLS ?', '[Insérer ici vos certifications réelles : normes API, EN 13645, directive ATEX, PPR validé par les autorités togolaises, etc.]'], ['Comment contacter votre service commercial ?', 'Par email à commercial@pls.tg, par téléphone au [numéro] ou via WhatsApp au [numéro]. Nos horaires : Lundi–Samedi de 7h à 19h. Astreinte urgences disponible 24h/24.']]
function FAQ() { const [open, setOpen] = useState(0); return <div className="faq">{faqs.map(([question, answer], index) => <div className={open === index ? 'faq-item open' : 'faq-item'} key={question}><button onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><ChevronDown size={16} /></button><p>{answer}</p></div>)}</div> }
function HomePage() { return <><section className="hero"><div className="hero-image" /><div className="hero-overlay" /><div className="hero-content container"><p className="eyebrow light"><span /> Dépôt GPL certifié — Lomé, Togo</p><h1>Stockage du butane<br /><em>à votre mesure.</em></h1><p className="hero-copy">PLS stocke du butane pour les industriels, les distributeurs GPL et les acteurs commerciaux du Togo et de la sous-région.</p><div className="hero-actions"><a className="button button-primary" href="#/contact">Demander un devis <ArrowUpRight size={17} /></a><a className="text-link light-link" href="#/a-propos">Découvrir PLS <ArrowDownRight size={17} /></a></div></div><div className="hero-side-note">01 <span /> Infrastructure & expertise</div></section><Facts /><section className="preview section container"><div className="section-intro"><div><p className="eyebrow"><span /> Nos services</p><h2>Une énergie essentielle,<br /><em>disponible.</em></h2></div><a className="text-link" href="#/services">Voir tous nos services <ArrowUpRight size={16} /></a></div><ProductCard /></section><section className="preview preview-dark section"><div className="preview-dark-img" style={{ backgroundImage: bg(IMG.refinery, 1900) }} /><div className="container preview-row"><div><p className="eyebrow light"><span /> À propos de PLS</p><h2>Votre fournisseur GPL<br /><em>de confiance.</em></h2></div><div><p>PLS est la filiale GPL de Power & Gas Storage SA (PGS), bénéficiant de ses infrastructures et de son expertise industrielle.</p><a className="button button-primary" href="#/a-propos">En savoir plus sur PLS <ArrowUpRight size={17} /></a></div></div></section><section className="preview section container"><div className="section-intro"><div><p className="eyebrow"><span /> Restés informés</p><h2>Actualités<br /><em>PLS.</em></h2></div><a className="text-link" href="#/actualites">Toutes les actualités <ArrowUpRight size={16} /></a></div><NewsGrid items={news.slice(0, 3)} /></section><section className="partner-preview section container"><div className="section-intro"><div><p className="eyebrow"><span /> Ils nous ont fait confiance</p><h2>Nos clients &<br /><em>partenaires.</em></h2></div></div><div className="source-images"><img src="https://pls.servicesitgroupe.com/wp-content/uploads/2026/06/sodigaz.png" alt="Sodigaz" /><img src="https://pls.servicesitgroupe.com/wp-content/uploads/2026/06/total.jpeg" alt="Total" /><img src="https://pls.servicesitgroupe.com/wp-content/uploads/2026/06/Capture.png" alt="Partenaire PLS" /></div></section></> }
function AboutPage() { return <><PageIntro eyebrow="Power & Liquids Storage" image={IMG.refinery} title={<>À propos de <em>PLS.</em></>}>Histoire · Mission · Équipe · Infrastructure</PageIntro><MediaBand image={IMG.seaDepot} caption="Le dépôt de stockage PLS — Lomé, Togo" /><section className="section container about-page"><div className="about-grid"><div><p className="eyebrow"><span /> Notre parcours</p><h2>Notre<br /><em>histoire.</em></h2><div className="timeline"><p><strong>Création</strong>Création de Power & Liquids Storage, filiale GPL de PGS, pour répondre aux besoins du marché togolais en gaz liquéfié.</p><p><strong>Mise en service</strong>Inauguration du dépôt de stockage homologué, équipé des systèmes de surveillance HSE de pointe.</p><p><strong>Expansion</strong>Développement des corridors de distribution vers l'intérieur du Togo et premiers contrats d'export sous-région.</p><p><strong>Aujourd'hui</strong>PLS consolide sa position de fournisseur GPL incontournable sur le marché togolais et régional.</p></div></div><div><p className="eyebrow"><span /> Notre ADN</p><h2>Mission · Vision ·<br /><em>Valeurs.</em></h2><div className="mvv-list"><div><strong>Notre Mission</strong>Garantir un approvisionnement en GPL fiable, sécurisé et compétitif pour les marchés locaux et régionaux, dans le respect des normes HSE les plus strictes.</div><div><strong>Notre Vision</strong>Devenir le premier fournisseur GPL intégré de l'Afrique de l'Ouest, reconnu pour la fiabilité de ses livraisons et la qualité de ses produits.</div><div><strong>Nos Valeurs</strong>Sécurité absolue · Fiabilité · Réactivité commerciale · Respect des engagements · Transparence tarifaire.</div></div></div></div></section></> }
function ServicesPage() { return <><PageIntro eyebrow="Stockage & distribution GPL" image={IMG.cylinderRows} title={<>Nos services <em>GPL.</em></>}>Butane · Sécurité HSE · Distribution Togo & sous-région · Commande</PageIntro><MediaBand image={IMG.cylindersChained} caption="Stockage conforme aux normes API 2510 & EN 13645" /><section className="section container"><ProductCard /><div className="comparison"><h2>Butane ?</h2><table><thead><tr><th>Caractéristique</th><th>Butane C<sub>4</sub>H<sub>10</sub></th></tr></thead><tbody><tr><td>Formule chimique</td><td>C<sub>4</sub>H<sub>10</sub></td></tr><tr><td>Évaporation par temps froid</td><td>Moins bon sous 0°C</td></tr><tr><td>Pression de vapeur</td><td>Plus basse</td></tr><tr><td>Usage principal</td><td>Domestique / petits commerces</td></tr><tr><td>Prix relatif</td><td>Plus économique</td></tr></tbody></table><a className="button button-dark" href="#/contact">Je ne sais pas lequel choisir - contactez nous <ArrowUpRight size={16} /></a></div></section><section className="order section"><div className="container"><div className="details-heading"><div><p className="eyebrow light"><span /> Simple et rapide</p><h2>Comment commander<br /><em>chez PLS ?</em></h2></div></div><OrderProcess /></div></section><section className="details section"><div className="container"><div className="details-heading"><div><p className="eyebrow"><span /> Sécurité</p><h2>Sécurité &<br /><em>normes HSE.</em></h2></div><p>Chez PLS, la sécurité est notre culture d’entreprise. Chaque membre de notre équipe est formé, responsabilisé et équipé pour prévenir tout incident.</p></div><div className="detail-grid"><div className="detail-panel"><h3>Objectif : zéro accident · zéro fuite · zéro incident environnemental</h3><div className="norm-list"><div><strong>Normes API 2510 & EN 13645</strong><span>Stockage GPL international</span></div><div><strong>Directive ATEX</strong><span>Zones explosibles</span></div><div><strong>PPR Validé — Autorités Togolaises</strong><span>Plan de Prévention des Risques</span></div></div></div><div className="safety-list"><div><strong>Capteurs de gaz</strong><span>Détecteurs de fuite aux points stratégiques. Alerte automatique si dépassement des seuils.</span></div><div><strong>Surveillance vidéo 24h/24</strong><span>CCTV couvrant l’intégralité du site. Enregistrement continu, accès sécurisé à distance.</span></div><div><strong>Contrôle de pression</strong><span>Manomètres et capteurs sur chaque cuve. Alerte automatique en cas d’anomalie.</span></div><div><strong>Plan d’urgence</strong><span>Détection → Confinement → Intervention → Rapport. 4 étapes claires, personnel formé.</span></div></div></div></div></section><section className="logistics section container"><div className="details-heading"><div><p className="eyebrow"><span /> Logistique</p><h2>Distribution &<br /><em>zones.</em></h2></div><p>PLS assure le stockage du butane sur l’ensemble du territoire togolais et peut approvisionner les marchés de la sous-région.</p></div><div className="zone-list">{zones.map((zone) => <div key={zone}><span>⌖</span><strong>{zone.split(' — ')[0]}</strong><small>{zone.split(' — ').slice(1).join(' — ')}</small></div>)}</div></section></> }
function TenderPage() { const conditions = ['Être une entreprise légalement constituée au Togo (RCCM valide)', 'Disposer d’une autorisation de transport de matières dangereuses (classe 2 — GPL)', 'Justifier d’une expérience d’au moins 2 ans dans le transport de gaz liquéfié', 'Fournir une attestation fiscale et sociale en règle', 'Présenter les certificats d’homologation des camions-citernes', 'Disposer d’une assurance responsabilité civile professionnelle valide']; const documents = ['Copie du registre de commerce (RCCM)', 'Attestation fiscale en cours de validité', 'Attestation de régularité sociale (CNSS)', 'Autorisation de transport de matières dangereuses', 'Certificats d’homologation des véhicules', 'Références de prestations similaires (attestations de bonne exécution)', 'CV des chauffeurs avec copies des certifications ADR', 'Offre technique détaillée (logistique, planning, moyens)', 'Offre financière (devis détaillé en FCFA HT)']; return <><PageIntro eyebrow="Appel d’offres · AO-PLS-2025-001" image={IMG.cageTanks} title={<>Voir le <em>dossier.</em></>}>Transport de propane et butane — Dépôt PLS Lomé</PageIntro><section className="section container tender-page"><div className="tender-meta"><span>Référence : AO-PLS-2025-001</span><strong>En cours</strong><span>Date de publication : [Date de publication]</span><span>Date limite de dépôt : [Date limite] à 17h00</span><span>Résultats attendus : [Date des résultats]</span></div><div className="tender-section"><h2>1. Description du besoin</h2><p>Power & Liquids Storage (PLS) lance un appel d’offres ouvert pour le <strong>transport routier de GPL (propane et butane)</strong> au départ de son dépôt de stockage situé à Lomé, Togo.</p><p>Les prestations concernent la livraison de gaz liquéfié vers les clients industriels, commerciaux et les distributeurs sur l’ensemble du territoire togolais et dans la sous-région ouest-africaine.</p><p>Le contrat est prévu pour une durée de <strong>12 mois renouvelables</strong>, à compter de la date de notification du marché.</p></div><div className="tender-section"><h2>2. Conditions de participation</h2><ul>{conditions.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="tender-section"><h2>3. Documents à fournir</h2><ul>{documents.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="tender-section"><h2>4. Critères d’évaluation</h2><div className="evaluation"><p>Offre financière (prix) <strong>40%</strong></p><p>Expérience et références <strong>30%</strong></p><p>Qualité technique de l’offre <strong>20%</strong></p><p>Délais d’intervention <strong>10%</strong></p></div></div><div className="tender-submit"><strong>Déposer votre offre</strong><span>Envoyez tous les documents requis en format PDF à appelsoffres@pls.tg avant la date limite.<br />Objet du mail : AO-PLS-2025-001 — [Nom de votre société]</span><a className="button button-primary" href="mailto:appelsoffres@pls.tg?subject=AO-PLS-2025-001 — Soumission">Envoyer mon offre <ArrowUpRight size={16} /></a></div></section></> }
function BonPlanPage() {
  const [active, setActive] = useState(null)
  const [zcOpen, setZcOpen] = useState(false)

  return <>
    <section className="bp-hero">
      <div className="bp-hero-bg" style={{ backgroundImage: bg(IMG.streetDelivery, 1900) }} />
      <div className="bp-hero-overlay" />
      <div className="bp-hero-glow bp-hero-glow-a" />
      <div className="bp-hero-glow bp-hero-glow-b" />
      <div className="container">
        <p className="eyebrow light"><span /> PLS</p>
        <h1>Bons Plans <em>&</em> ZenCard</h1>
        <p className="bp-hero-sub">Offres spéciales, promotions et avantages exclusifs sélectionnés pour vous.</p>
        <div className="bp-hero-actions">
          <button className="button button-primary" type="button" onClick={() => setZcOpen(true)}><CreditCard size={17} /> Recharger ma ZenCard</button>
        </div>
        <div className="bp-stats">
          <div><strong>9</strong><span>Offres actives</span></div>
          <div className="bp-stat-sep" />
          <div><strong>ZenCard</strong><span>Votre carte avantages</span></div>
        </div>
      </div>
    </section>

    <section className="bon-plan section">
      <div className="container">
        <div className="section-heading-center">
          <p className="eyebrow"><span /> Offres & Promotions</p>
          <h2>Nos bons plans <em>du moment.</em></h2>
        </div>

        <div className="bp-grid">
          {zencardOffers.map((o) => <div className="bp-card" key={o.title} onClick={() => setActive(o)}>
            <span className="bp-badge">ZenCard</span>
            <div className="bp-img" style={{ backgroundImage: bg(o.image, 700) }} />
            <div className="bp-overlay"><ZoomIn size={15} /> Agrandir</div>
            <div className="bp-footer">
              <span className="bp-name">{o.title}</span>
              <ArrowUpRight size={15} />
            </div>
          </div>)}

          <div className="bp-text-card">
            <div className="bp-text-icon"><Lightbulb size={19} /></div>
            <span className="bp-text-tag">Bon Plan</span>
            <h3>Formation Gratuite : Maîtrisez Excel pour les RH</h3>
            <p>Le groupe vous offre un accès gratuit à sa formation en ligne « Excel pour les professionnels RH » pour tout abonnement…</p>
            <a className="bp-text-link" href="https://kapiconsult.tg/articles/formation-gratuite-maitrisez-excel-pour-les-rh-69b2408f8940d" target="_blank" rel="noopener noreferrer">Voir le détail <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>
    </section>

    {active ? <div className="bp-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setActive(null) }}>
      <div className="bp-lightbox">
        <button className="bp-lightbox-close" onClick={() => setActive(null)} aria-label="Fermer"><X size={18} /></button>
        <div className="bp-lightbox-img" style={{ backgroundImage: bg(active.image, 1200) }} />
        <div className="bp-lightbox-caption">{active.title}</div>
      </div>
    </div> : null}

    {zcOpen ? <div className="bp-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setZcOpen(false) }}>
      <div className="zc-modal-box">
        <button className="bp-modal-close" onClick={() => setZcOpen(false)} aria-label="Fermer"><X size={18} /></button>
        <div className="zc-modal-icon"><CreditCard size={28} /></div>
        <h2>Recharge ZenCard</h2>
        <p>Rechargez votre carte avantages en quelques clics.</p>
        <div className="zc-modal-notice">
          <Construction size={24} />
          <strong>Service bientôt disponible</strong>
          <span>La recharge en ligne est en cours de déploiement. Contactez-nous pour toute urgence.</span>
        </div>
        <div className="zc-modal-actions">
          <a className="button button-primary" href="#/contact">Nous contacter</a>
          <button className="zc-modal-close-btn" type="button" onClick={() => setZcOpen(false)}>Fermer</button>
        </div>
      </div>
    </div> : null}
  </>
}
function CareerPage() {
  return <>
    <PageIntro eyebrow="Carrière chez PLS" image={IMG.fieldWorker} title={<>Travailler <em>chez PLS.</em></>}>Intégrez une équipe engagée dans le secteur GPL, au Togo et en Afrique de l’Ouest</PageIntro>
    <section className="career section">
      <div className="container">
        <h2>Pourquoi nous rejoindre ?</h2>
        <div className="career-items">
          <p><strong>Secteur essentiel</strong>Le GPL est un produit de première nécessité. Contribuez directement à l’approvisionnement énergétique des ménages et entreprises togolaises.</p>
          <p><strong>Formation continue</strong>Formations HSE, certifications techniques, montée en compétences : PLS investit dans le développement de chaque membre de son équipe.</p>
          <p><strong>Groupe PGS</strong>Filiale d’un groupe multiénergie en expansion, PLS offre des perspectives d’évolution vers d’autres entités du groupe PGS en Afrique de l’Ouest.</p>
        </div>
        <div className="career-links">
          <a className="career-link-card" href="#/carriere/offres">
            <div className="career-link-icon"><Briefcase size={22} /></div>
            <div><strong>Offres d’emploi</strong><span>Consultez les {jobs.length} postes actuellement ouverts au dépôt PLS de Lomé.</span></div>
            <ArrowUpRight size={18} />
          </a>
          <a className="career-link-card" href="#/carriere/candidature-spontanee">
            <div className="career-link-icon"><Send size={20} /></div>
            <div><strong>Candidature spontanée</strong><span>Aucune offre ne correspond ? Envoyez-nous votre profil, nous le gardons pour les prochaines ouvertures.</span></div>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  </>
}
function JobApplyForm({ job }) {
  return <form className="quote-form apply-form" action="mailto:rh@pls.tg" method="post" encType="text/plain">
    <input type="hidden" name="POSTE" value={job.title} />
    <label>NOM COMPLET *<input name="NOM" placeholder="Prénom Nom" required /></label>
    <label>E-MAIL *<input type="email" name="EMAIL" placeholder="email@exemple.com" required /></label>
    <label>TÉLÉPHONE *<input name="TELEPHONE" placeholder="+228 00 00 00 00" required /></label>
    <label>DISPONIBILITÉ *<select name="DISPONIBILITE" required><option value="">Sélectionner</option><option>Immédiate</option><option>Sous 1 mois</option><option>Sous 3 mois</option></select></label>
    <label>LETTRE DE MOTIVATION *<textarea name="MESSAGE" placeholder="Présentez votre parcours et votre motivation pour ce poste ..." required /></label>
    <p className="apply-note">Un brouillon d’email pré-rempli s’ouvre dans votre messagerie avec ces informations : joignez-y votre CV avant de l’envoyer à rh@pls.tg.</p>
    <button className="button button-primary" type="submit">Envoyer ma candidature <ArrowUpRight size={17} /></button>
  </form>
}
function SpontaneousForm() {
  return <form className="quote-form" action="mailto:rh@pls.tg" method="post" encType="text/plain">
    <label>NOM COMPLET *<input name="NOM" placeholder="Prénom Nom" required /></label>
    <label>E-MAIL *<input type="email" name="EMAIL" placeholder="email@exemple.com" required /></label>
    <label>TÉLÉPHONE *<input name="TELEPHONE" placeholder="+228 00 00 00 00" required /></label>
    <label>DOMAINE SOUHAITÉ *<select name="DOMAINE" required><option value="">Sélectionner</option><option>Opérations / Dépôt GPL</option><option>HSE / Sécurité industrielle</option><option>Transport / Logistique</option><option>Commercial / Clientèle</option><option>Administratif / Comptabilité</option><option>Technique / Ingénierie</option></select></label>
    <label>LETTRE DE MOTIVATION *<textarea name="MESSAGE" placeholder="Présentez votre profil et le type de poste que vous recherchez ..." required /></label>
    <p className="apply-note">Un brouillon d’email pré-rempli s’ouvre dans votre messagerie avec ces informations : joignez-y votre CV avant de l’envoyer à rh@pls.tg.</p>
    <button className="button button-primary" type="submit">Envoyer ma candidature <ArrowUpRight size={17} /></button>
  </form>
}
function JobsPage() {
  const [applyJob, setApplyJob] = useState(null)
  return <>
    <PageIntro eyebrow="Carrière · Offres d’emploi" image={IMG.fieldWorker} title={<>Nos offres <em>d’emploi.</em></>}>{jobs.length} postes ouverts au dépôt PLS — remplissez le formulaire pour postuler</PageIntro>
    <section className="section container">
      <div className="job-list">
        {jobs.map((j) => <div className="job-card" key={j.title}>
          <div className="job-icon"><Briefcase size={20} /></div>
          <div className="job-main">
            <h3 className="job-title">{j.title}</h3>
            <div className="job-meta"><span>{j.type}</span><span>{j.location}</span></div>
            <p className="job-desc">{j.desc}</p>
          </div>
          <button className="button button-primary btn-sm" type="button" onClick={() => setApplyJob(j)}>Postuler <ArrowUpRight size={14} /></button>
        </div>)}
      </div>
      <p className="tender-contact">Une question sur nos recrutements ? <a href="mailto:rh@pls.tg">rh@pls.tg</a></p>
    </section>

    {applyJob ? <div className="bp-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setApplyJob(null) }}>
      <div className="apply-modal-box">
        <button className="bp-modal-close" onClick={() => setApplyJob(null)} aria-label="Fermer"><X size={18} /></button>
        <p className="eyebrow"><span /> Postuler</p>
        <h3>{applyJob.title}</h3>
        <p className="apply-modal-sub">{applyJob.type} · {applyJob.location}</p>
        <JobApplyForm job={applyJob} />
      </div>
    </div> : null}
  </>
}
function SpontaneousPage() {
  return <>
    <PageIntro eyebrow="Carrière · Candidature spontanée" image={IMG.fieldWorker} title={<>Candidature <em>spontanée.</em></>}>Aucune offre ne correspond à votre profil ? Remplissez le formulaire, nous vous répondrons.</PageIntro>
    <section className="section container contact-page">
      <div className="contact-layout">
        <div>
          <p className="eyebrow"><span /> Pourquoi nous rejoindre</p>
          <h2>Rejoindre<br /><em>l’équipe PLS.</em></h2>
          <p>PLS recrute régulièrement au-delà des postes affichés. Envoyez-nous votre profil : nous le conservons pour nos prochaines ouvertures.</p>
          <div className="mvv-list">
            <div><strong>Secteur essentiel</strong>Le GPL est un produit de première nécessité. Contribuez directement à l’approvisionnement énergétique des ménages et entreprises togolaises.</div>
            <div><strong>Formation continue</strong>Formations HSE, certifications techniques, montée en compétences : PLS investit dans le développement de chaque membre de son équipe.</div>
            <div><strong>Groupe PGS</strong>Filiale d’un groupe multiénergie en expansion, PLS offre des perspectives d’évolution vers d’autres entités du groupe PGS en Afrique de l’Ouest.</div>
          </div>
          <p className="spontaneous-profiles"><strong>Profils recherchés :</strong> Opérateurs de dépôt GPL · Techniciens HSE / Sécurité industrielle · Chauffeurs poids lourd (matières dangereuses) · Commercial / Chargé de clientèle · Comptable / Administratif · Ingénieur génie chimique / mécanique</p>
        </div>
        <SpontaneousForm />
      </div>
    </section>
  </>
}
function ContactPage() { return <><PageIntro eyebrow="Demandez votre devis gratuit" image={IMG.seaDepot} title={<>Contactez <em>PLS.</em></>}>Butane — Notre équipe vous répond en moins de 24 heures</PageIntro><section className="section container contact-page"><div className="contact-layout"><div><p className="eyebrow"><span /> Formulaire de devis</p><h2>Remplissez<br /><em>votre demande.</em></h2><p>Notre équipe commerciale étudie votre demande et vous propose une offre tarifaire adaptée en moins de 24 heures.</p><div className="contact-details light-details"><span>Email commercial</span><a href="mailto:commercial@pls.tg">commercial@pls.tg</a><span>Téléphone / WhatsApp</span><strong>[Numéro PLS] · [Numéro WhatsApp]</strong><span>Dépôt PLS</span><strong>[Adresse complète, Lomé, Togo]</strong><span>Horaires</span><strong>Lun–Sam : 7h–19h · Astreinte urgences : 24h/24</strong></div></div><QuoteForm /></div></section><section className="section container"><div className="partners-heading"><div><p className="eyebrow"><span /> Questions fréquentes</p><h2>FAQ</h2></div></div><FAQ /></section></> }

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/')
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => { const onHashChange = () => { setRoute(window.location.hash || '#/'); setMenuOpen(false); window.scrollTo(0, 0) }; window.addEventListener('hashchange', onHashChange); return () => window.removeEventListener('hashchange', onHashChange) }, [])
  const page = route === '#/a-propos' ? <AboutPage />
    : route === '#/services' ? <ServicesPage />
    : route.startsWith('#/actualites/') ? <NewsArticlePage slug={route.replace('#/actualites/', '')} />
    : route === '#/actualites' ? <NewsPage />
    : route === '#/bon-plan/voir-dossier' ? <TenderPage />
    : route === '#/bon-plan' ? <BonPlanPage />
    : route === '#/carriere/offres' ? <JobsPage />
    : route === '#/carriere/candidature-spontanee' ? <SpontaneousPage />
    : route === '#/carriere' ? <CareerPage />
    : route === '#/contact' ? <ContactPage />
    : <HomePage />
  return <div className="site-shell"><Header route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main>{page}</main><Footer /></div>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
