import { useEffect } from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import styles from "./packaging.module.css";

const steps = [
  ["01", "Discovery & requirements", "Understand the product, intended use, filling and sealing conditions, shelf-life objectives, distribution environment, target markets and volumes."],
  ["02", "Artwork & design", "Support artwork development, dielines, print-ready file preparation, colour targets and visual presentation, alongside your brand and regulatory teams."],
  ["03", "Structure & material development", "Evaluate polymer films, barrier requirements, thickness, sealant layers, rigid formats, coatings and laminate structures for protection, machinability, cost and presentation."],
  ["04", "Testing & performance validation", "Plan and coordinate application-specific testing and production trials, such as seal integrity, bond strength, transmission, print performance, compatibility and shelf-life studies, as appropriate."],
  ["05", "Production & quality", "Coordinate samples, specifications, approvals and commercial manufacturing through our contract manufacturing network, with agreed quality and documentation requirements."],
  ["06", "Delivery & ongoing support", "Coordinate finished-product supply, logistics and replenishment planning, with technical support for changes, troubleshooting and continuous improvement."],
];

const flexible = [
  { image: "02-pouches-rollstock.png", alt: "Printed stand-up pouch and flexible packaging rollstock", title: "Stand-up pouches & custom formats", body: "Printed or unprinted stand-up pouches, flat pouches and custom bag formats. Options may include resealable zippers, tear notches, gussets, high-barrier structures and matte or gloss finishes selected for the application.", applications: "Snacks, dry foods, frozen foods, specialty ingredients and consumer products." },
  { image: "0201-pouches-rollstock.jpeg", alt: "Flexible packaging rollstock for converting applications", title: "Printed & unprinted rollstock", body: "Single-layer and laminated rollstock for form-fill-seal, flow-wrapping and other converting applications. We help specify web width, thickness, winding direction, print repeat, seal performance and machine compatibility.", applications: "Food packs, automated bagging, wraps and flexible packaging converting." },
  { image: "03-food-lidding.png", alt: "Top-seal food trays with peel-back lidding film", title: "Lidding films & sealing structures", body: "Custom lidding and top-seal film structures for trays and containers, including peelable, resealable and permanent-seal options where available. We consider tray compatibility, clarity, seal strength, line conditions and product freshness needs.", applications: "Fresh produce, ready meals, snacks and chilled food packaging." },
  { image: "04-bread-produce-bags.png", alt: "Bread and fresh produce bags with and without zippers", title: "Bakery & produce bags", body: "Clear or printed bread bags, bakery packaging and fresh produce bags, with or without zippers. Design considerations include ventilation, perforation, product visibility, film gauge and pack-line requirements.", applications: "Bread, buns, bakery products, fresh vegetables and fruits." },
  { image: "05-industrial-films.png", alt: "Protective film rolls for greenhouse, construction and outdoor use", title: "Agricultural, construction & outdoor films", body: "Specialized film sourcing and technical support for greenhouse and crop-protection applications, construction protection, industrial goods and outdoor storage or packaging. Gauge, durability, tear resistance, weather exposure and UV performance are evaluated against the application.", applications: "Agriculture, greenhouses, building materials, protective covers, industrial and outdoor packaging." },
  { image: "06-medical-materials.png", alt: "Healthcare packaging material concepts", title: "Films for medical & healthcare applications", body: "Application-specific film and laminate sourcing for healthcare and medical packaging projects. We help define cleanliness, material compatibility, seal requirements, barrier needs and required documentation with customers and qualified manufacturing partners.", applications: "Protective healthcare packaging and medical packaging material development, subject to intended-use qualification and applicable requirements." },
];

const rigidItems = [
  "Clear top-seal trays for compatible film-lidding applications", "Vented and non-vented hinged clamshells", "Berry punnets and baskets", "Clear bowls, bases, lids and domes", "Bakery, fresh-cut and specialty food containers", "Custom thermoformed formats, subject to feasibility and tooling requirements",
];

const benefits = [
  ["Material science meets market needs", "Connect the chemistry of films, inks, coatings and adhesives with the practical realities of packaging design and production."],
  ["One point of coordination", "Align customer requirements with our contract manufacturing network and simplify coordination across technical and commercial stakeholders."],
  ["Commercially minded engineering", "Consider package performance, machine compatibility, print quality, total delivered cost, procurement and scalability together."],
  ["Forward-looking development", "Explore practical innovations and responsible material choices supported by evidence as materials, converting technologies and market needs evolve."],
  ["Long-term partnership", "Support development, qualification, commercial supply and continuous improvement with transparent communication and defined quality expectations."],
];

function SectionHeading({ eyebrow, title, body, light = false }) {
  return <div className={`${styles.sectionHeading} ${light ? styles.headingLight : ""}`}><span className={styles.eyebrow}>{eyebrow}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}

function PackagingCard({ item, index }) {
  return <article className={styles.productCard}>
    <div className={styles.productImage}><img src={`/src/assets/images/${item.image}`} alt={item.alt} loading="lazy" /><span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span></div>
    <div className={styles.productBody}><h3>{item.title}</h3><p>{item.body}</p><p className={styles.applications}><strong>Applications</strong>{item.applications}</p></div>
  </article>;
}

export default function Packaging() {
  useEffect(() => {
    document.title = "Flexible & Rigid Packaging Solutions | Synrthy Materials";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "From artwork and structure development to finished packaging supply. Discover Synrthy’s flexible films, pouches, rigid containers, printing expertise and technical consulting.";
  }, []);

  return <div className={styles.page}>
    <Navbar />
    <main>
      <section className={styles.hero} id="packaging-top">
        <div className={`${styles.heroInner} container`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Packaging solutions · From concept to shelf</span>
            <h1>Engineered Packaging.<br /><em>From Concept to Shelf.</em></h1>
            <p>At Synrthy Materials Corporation, we bring together material science, packaging engineering, print expertise and a network of contract manufacturing partners to take your packaging from initial concept to commercial delivery.</p>
            <p>Whether you are launching a new product, improving an existing package or securing a reliable source of finished packaging, we help you make informed choices at every stage — from artwork and material structures to performance validation, production and supply.</p>
            <div className={styles.heroActions}><a className={styles.primaryButton} href="/#contact">Discuss Your Packaging Project <span aria-hidden="true">↗</span></a><a className={styles.secondaryButton} href="#solutions">Explore Our Packaging Solutions <span aria-hidden="true">↓</span></a></div>
            <div className={styles.heroFacts}><span>End-to-end development</span><span>Flexible & rigid formats</span><span>Print expertise</span><span>Technical consulting</span></div>
          </div>
          <div className={styles.heroVisual}><img src="/src/assets/images/01-hero.png" alt="Assortment of flexible pouches and rigid food packaging" fetchPriority="high" /><div className={styles.heroCaption}><span>Packaging expertise.</span><span>Manufacturing reach.</span></div></div>
        </div>
      </section>

      <section className={`${styles.development} ${styles.section}`} id="development">
        <div className="container"><SectionHeading eyebrow="End-to-end development" title="Built around your product. Designed for the real world." body="Packaging is more than a container. It protects your product, communicates your brand, supports efficient production and shapes the customer’s experience. We start by understanding the product, application, packing line, distribution environment and commercial objectives." />
          <p className={styles.developmentIntro}>Our technical team works alongside our customers and contract manufacturing partners to translate requirements into practical, scalable packaging solutions.</p>
          <div className={styles.workflow}>{steps.map(([number, title, body]) => <article className={styles.step} key={number}><span className={styles.stepNumber}>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
          <a className={styles.textLink} href="/#contact">Start a Packaging Development Project <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={`${styles.flexible} ${styles.section}`} id="solutions">
        <div className="container"><SectionHeading eyebrow="Flexible packaging" title="Flexible packaging that performs — and stands out." body="From premium consumer-facing packaging to specialized protective films, we support material selection, structure development, printing and converting for products and equipment." />
          <div className={styles.productGrid}>{flexible.map((item, i) => <PackagingCard key={item.title} item={item} index={i} />)}</div>
          <div className={styles.sectionCta}><p>Looking for the right flexible format, film structure or print solution?</p><a className={styles.primaryButton} href="/#contact">Request Samples or a Flexible Packaging Quote <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      <section className={`${styles.rigid} ${styles.section}`} id="rigid">
        <div className={`${styles.rigidGrid} container`}><div className={styles.rigidPhoto}><img src="/src/assets/images/07-rigid-packaging.png" alt="Assorted clear rigid containers, trays, clamshells and bowls" loading="lazy" /><span className={styles.photoLabel}>Rigid packaging · Format options</span></div>
          <div className={styles.rigidCopy}><span className={styles.eyebrow}>Rigid packaging</span><h2>Rigid packaging for product protection and shelf appeal.</h2><p>We work with manufacturing partners to support thermoformed rigid packaging requirements, including clear PET and recycled-content material options where technically appropriate and documented. From stock formats to custom development, our focus is on fit, protection, efficient packing and retail presentation.</p><ul className={styles.rigidList}>{rigidItems.map((item) => <li key={item}>{item}</li>)}</ul><p>We assess product dimensions, pack weight, closure and ventilation needs, stacking and transport requirements, equipment compatibility and presentation. For custom programs, we can coordinate concept review, sample development, prototyping and tooling discussions with our manufacturing partners.</p><a className={styles.textLink} href="/#contact">Explore Rigid Packaging Options <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      <section className={`${styles.printing} ${styles.section}`} id="printing"><div className="container"><SectionHeading eyebrow="Printing & converting expertise" title="Great packaging begins with great print." body="Packaging is often a customer’s first physical interaction with a brand. Our experience in flexible packaging, liquid printing inks, coatings and converting helps customers achieve attractive shelf presentation while considering production consistency and functional performance." />
        <div className={styles.printGrid}><article className={styles.printCard}><img src="/src/assets/images/08-flexo-printing.png" alt="Flexographic press printing a packaging film web" loading="lazy" /><div><span>01 · Flexographic</span><h3>Flexographic printing</h3><p>Technical support for water-based and solvent-based ink systems, colour management, printability, press setup, anilox and plate considerations, defect investigation, substrate selection and repeatable colour standards, as applicable.</p></div></article><article className={styles.printCard}><img src="/images/09-gravure-printing.webp" alt="Rotogravure cylinders and printed flexible packaging film" loading="lazy" /><div><span>02 · Rotogravure</span><h3>Rotogravure printing</h3><p>Expertise in gravure ink and substrate compatibility, high-quality image reproduction, colour consistency, drying behaviour, cylinder-related print considerations and print-to-laminate performance.</p></div></article></div>
        <div className={styles.inkPanel}><div><span className={styles.eyebrow}>Inks, coatings & lamination adhesives</span><h3>Connect chemistry with finished-package performance.</h3><p>We help customers evaluate ink selection and colour matching, print adhesion, functional and decorative coatings, lamination adhesives, bond performance, cure considerations and substrate compatibility. Technical evaluation can include rub resistance, blocking, coating performance and seal integrity, where required.</p></div><a className={styles.secondaryButton} href="/#contact">Speak With Our Technical Team <span aria-hidden="true">↗</span></a></div>
        <p className={styles.printNote}>The printing process is selected with your artwork complexity, production volumes, substrate, quality requirements, economics and manufacturing availability in mind.</p>
      </div></section>

      <section className={`${styles.consulting} ${styles.section}`} id="consulting"><div className="container"><SectionHeading eyebrow="Packaging consulting & technical services" title="An extension of your packaging team." body="Synrthy provides independent technical consulting to brand owners, food processors, packaging converters and manufacturers. Scope is tailored to a single technical challenge or an ongoing external packaging resource." />
        <div className={styles.consultGrid}><div className={styles.consultPhoto}><img src="/src/assets/images/10-technical-consulting.png" alt="Packaging technical consulting and laboratory evaluation" loading="lazy" /></div><article className={styles.consultCard}><span className={styles.consultLabel}>For defined objectives</span><h3>Project-based consulting</h3><ul>{["New packaging development and structure review", "Packaging redesign, performance optimization and material substitution", "Printing, ink room, colour management and process assessments", "Troubleshooting print, coating, lamination, sealing or converting issues", "Supplier evaluation, technical specifications and trial planning", "Shelf-life study planning and technical coordination", "Technical audits, training and actionable improvement reports"].map((x) => <li key={x}>{x}</li>)}</ul><a className={styles.textLink} href="/#contact">Discuss a Consulting Engagement <span aria-hidden="true">↗</span></a></article>
          <article className={styles.consultCard}><span className={styles.consultLabel}>For continuity and ongoing support</span><h3>Annual technical advisory</h3><ul>{["Recurring technical reviews and agreed support schedule", "Ongoing product development and qualification assistance", "Supplier and material performance reviews", "Manufacturing and process troubleshooting", "Training and standardization initiatives", "Periodic improvement recommendations and market/technology updates"].map((x) => <li key={x}>{x}</li>)}</ul><p className={styles.terms}>Available under mutually agreed scopes of work, deliverables, response expectations and commercial terms.</p><a className={styles.textLink} href="/#contact">Discuss an Advisory Program <span aria-hidden="true">↗</span></a></article></div>
      </div></section>

      <section className={`${styles.why} ${styles.section}`} id="why-synrthy"><div className="container"><SectionHeading eyebrow="Why Synrthy" title="Packaging knowledge that moves your business forward." />
        <div className={styles.benefitGrid}>{benefits.map(([title, body], i) => <article className={styles.benefit} key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div></section>

      <section className={styles.finalCta} id="packaging-contact"><div className={`${styles.finalInner} container`}><div><span className={styles.eyebrow}>Let’s make your next step practical</span><h2>Let’s build packaging that works for your product — and your business.</h2><p>Have a new product launch, an existing packaging challenge, a film requirement or a target you need to achieve? Share your application, specifications, estimated volumes and timeline. Our team will help identify the next practical step, from an initial consultation to samples, material recommendations or a commercial quotation.</p></div><div className={styles.finalActions}><a className={styles.lightButton} href="/#contact">Request a Packaging Consultation <span aria-hidden="true">↗</span></a><a className={styles.finalEmail} href="mailto:info@synrthy.com">Email Our Team · info@synrthy.com</a></div></div></section>
      <p className={styles.disclosure}>Illustrative product and process imagery. Formats, materials, features and availability are subject to application review, agreed specifications, manufacturing capability and qualification requirements.</p>
    </main>
    <Footer />
  </div>;
}
