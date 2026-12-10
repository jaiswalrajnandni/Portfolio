/* =========================================================
   Rajnandni Jaiswal – Portfolio scripts
   EDIT YOUR PROJECTS IN THE "projects" ARRAY BELOW.
   ========================================================= */

/*
  How to add a project: copy one { ... } block, change the values.
  - image: put the screenshot in assets/images/ and use a relative path.
  - categories: any of "WordPress", "WooCommerce", "Shopify", "PHP",
    "Business Websites", "eCommerce" (a project can have several).
  - live: the live website URL ("" hides the link).
  - wide: true makes the card span the full width.
  ALL ENTRIES BELOW ARE PLACEHOLDERS – replace them with your real projects.
*/
const projects = [
    {
    title: "I Do Not Need A Brand",
    image: "assets/images/i-do-not-need-a-brand.png",
    categories: ["WooCommerce", "WordPress", "eCommerce"],
    tech: ["WordPress", "Astra Theme", "Elementor", "WooCommerce", "Lumise Product Designer", "ShopLentor", "Payment Gateway"],
    description: "A custom eCommerce website developed for personalised product design and online shopping. The website allows customers to customise products using the Lumise Product Designer Tool and purchase them through an integrated WooCommerce store.",
    contribution: "Independently developed the complete website, including WordPress setup, Astra theme customization, Elementor page building, WooCommerce store configuration, Lumise product designer integration and ShopLentor plugin setup.",
    live: "https://idonotneedabrand.com/",
    wide: true
  },
  {
  title: "Gifterna",
  image: "assets/images/gifterna.png",
  categories: ["WooCommerce", "WordPress", "eCommerce"],
  tech: ["WordPress", "Astra Theme", "Elementor", "WooCommerce", "PPOM for WooCommerce", "ShopLentor", "Stripe Gateway"],
  description: "An eCommerce website developed for personalised gifting products, featuring product customisation options, a user-friendly shopping experience and secure online payment integration.",
  contribution: "Independently developed the complete website, including WordPress setup, Astra theme customization, Elementor page building, WooCommerce store configuration, PPOM product options integration, ShopLentor setup and Stripe payment gateway integration.",
  live: "https://gifterna.com/"
  },
  {
    title: "London Web Experts",
    image: "assets/images/london-web-experts.png",
    categories: ["WordPress", "Business Websites"],
    tech: ["WordPress", "Elementor", "Astra Theme"],
    description: "A professional business website developed for London Web Experts, featuring a clean layout, responsive design and clear presentation of web development and digital services.",
    contribution: "Independently developed the website using WordPress, Astra theme and Elementor, including page building, layout customization and website setup.",
    live: "https://londonwebexperts.co.uk/"
  },
  {
  title: "Om Paithani",
  image: "assets/images/om-paithani.png",
  categories: ["Shopify", "eCommerce", "Fashion & Clothing"],
  tech: ["Shopify"],
  description: "An eCommerce website developed for a traditional Paithani saree business, showcasing its product collection and providing customers with an online shopping experience.",
  contribution: "Worked on the project as part of the team at Quality Zone Infotech, contributing to Shopify store development, website setup and eCommerce presentation.",
  live: "https://www.ompaithani.com/",
  wide: true
  },
  {
  title: "Property Value Wow",
  image: "assets/images/property-value-wow.png",
  categories: ["WordPress", "Business Websites", "Real Estate"],
  tech: ["WordPress", "Astra Theme", "Elementor"],
  description: "A professional property website developed to present property-related information and services through a clean, user-friendly and responsive design.",
  contribution: "Independently developed the website using WordPress, Astra theme and Elementor, including website setup, page design, layout customization and responsive page building.",
  live: "https://propertyvaluewow.co.uk/"
  },
  {
  title: "First Safety Solution",
  image: "assets/images/first-safety-solution.png",
  categories: ["WooCommerce", "WordPress", "Business Websites", "eCommerce"],
  tech: ["WordPress", "Astra Theme", "Elementor", "Site Kit by Google", "Tidio Chat", "WooCommerce", "WooCommerce Stripe Gateway"],
  description: "A professional health and safety consultancy and training website developed to showcase training courses, safety services and online course bookings, with integrated live chat and secure online payments.",
  contribution: "Independently developed the website, including WordPress setup, Astra theme customization, Elementor page building, WooCommerce course store configuration, Stripe payment integration, Google Site Kit setup and Tidio live chat integration.",
  live: "https://firstsafetysolution.com/"
  },
  {
  title: "Bullseye Focus Academy",
  image: "assets/images/bullseye-focus-academy.png",
  categories: ["WooCommerce", "WordPress", "Business Websites", "eCommerce"],
  tech: ["WordPress", "Astra Theme", "Elementor", "Rank Math SEO", "WooCommerce", "WooCommerce Price Based on Country", "WooCommerce Stripe Gateway"],
  description: "An educational and training website developed to showcase courses and provide a user-friendly online booking and purchasing experience, with country-based pricing and secure payment integration.",
  contribution: "Independently developed the website, including WordPress setup, Astra theme customization, Elementor page building, WooCommerce store configuration, country-based pricing setup, Stripe payment integration and Rank Math SEO plugin configuration.",
  live: "https://bullseyefocusacademy.com/",
  wide: true
  },
  {
  title: "Exam Plus Mock",
  image: "assets/images/exam-plus-mock.png",
  categories: ["WooCommerce", "WordPress", "Educational Websites", "eLearning"],
  tech: ["WordPress", "Astra Theme", "Elementor", "MasterStudy Elementor Widgets", "Quiz Maker", "Rank Math SEO", "STM Configurations", "WooCommerce", "WooCommerce PayPal Payments", "WooCommerce Stripe Gateway", "Envato Market"],
  description: "An educational and exam preparation website developed to provide online learning resources, practice quizzes and mock tests, with integrated eCommerce functionality for course purchases and secure online payments.",
  contribution: "Independently developed the website using WordPress, Astra theme and Elementor, including page building, educational widget integration, quiz functionality setup, WooCommerce configuration, PayPal and Stripe payment integration, and Rank Math SEO plugin setup.",
  live: "https://examplusmock.co.uk/"
  },
  {
  title: "Just Course Booking",
  image: "assets/images/just-course-booking.png",
  categories: ["WordPress", "Educational Websites", "eLearning", "eCommerce"],
  tech: ["WordPress", "XStore Theme", "Elementor PRO", "WooCommerce", "Tutor LMS", "Quiz Maker", "PPOM for WooCommerce", "Google for WooCommerce", "Rank Math SEO", "Site Kit by Google", "Wordfence Security", "XStore Core"],
  description: "An online training and course booking website developed to offer construction and professional training courses. The platform combines eLearning features, course booking, online quizzes and WooCommerce shopping functionality.",
  contribution: "Independently developed the complete website, including WordPress setup, XStore theme customization, page building, Tutor LMS integration, quiz functionality setup, WooCommerce configuration, product customization options, Google integration and website security setup.",
  live: "https://justcoursebooking.com/"
  },
  {
  title: "S9 Training Solutions",
  image: "assets/images/s9-training-solutions.png",
  categories: ["WordPress", "Educational Websites", "eLearning", "eCommerce"],
  tech: ["WordPress", "Edumoon Child Theme", "Elementor", "Tutor LMS", "Tutor LMS Elementor Addons", "WooCommerce", "WooPayments", "Stripe WooCommerce", "Event Booking Manager for WooCommerce", "CMB2", "Rank Math SEO", "Redux Framework", "Site Kit by Google"],
  description: "An online training and education website developed to showcase professional training courses, manage course bookings and provide an accessible eLearning experience with integrated online payments.",
  contribution: "Independently developed the complete website, including WordPress setup, Edumoon Child Theme customization, Elementor page building, Tutor LMS and its Elementor addons integration, WooCommerce configuration, event booking setup, payment gateway integration and Rank Math SEO plugin configuration.",
  live: "https://s9trainingsolutions.com/",
  wide: true
  },
  {
  title: "The Big Five Coffee NZ",
  image: "assets/images/the-big-five-coffee-nz.png",
  categories: ["WordPress", "Business Websites", "Food & Beverage"],
  tech: ["WordPress", "Astra Theme", "Elementor", "FooGallery", "Popup Maker"],
  description: "A coffee business website developed to showcase African-inspired coffee culture in New Zealand, featuring premium coffee blends, brand information and an engaging visual gallery.",
  contribution: "Independently developed the website using WordPress, Astra Theme and Elementor, including page building, layout customization, FooGallery integration and Popup Maker configuration.",
  live: "https://thebigfivecoffeenz.com/"
  },
  {
  title: "VR Garage",
  image: "assets/images/vr-garage.png",
  categories: ["WordPress", "Business Websites", "Automotive"],
  tech: ["WordPress", "Astra Theme", "Elementor"],
  description: "A professional automotive business website developed to showcase garage management software, its features and business solutions through a modern, responsive layout.",
  contribution: "Independently developed the website using WordPress, Astra Theme and Elementor, including website setup, page building and layout customization.",
  live: "https://vrgarage.co/"
},
{
  title: "Deeper Clean Services",
  image: "assets/images/deeper-clean-services.png",
  categories: ["WordPress", "Business Websites", "Cleaning Services"],
  tech: ["WordPress", "Astra Theme", "Elementor"],
  description: "A cleaning services website developed to showcase residential and commercial cleaning solutions in Christchurch, with a responsive design and clear service presentation.",
  contribution: "Independently developed the website using WordPress, Astra Theme and Elementor, including website setup, page building and layout customization.",
  live: "https://deeperclean.co.nz/", 
  wide: true
},
{
  title: "Haven on the Farm",
  image: "assets/images/haven-on-the-farm.png",
  categories: ["WordPress", "Business Websites", "Hospitality"],
  tech: ["WordPress", "Elementor"],
  description: "A farm and hospitality website developed to present the venue, property information and visitor experience through a visually appealing and user-friendly layout.",
  contribution: "Collaborated with a team on website development using WordPress and Elementor, contributing to page building and layout customization.",
  live: "https://havenonthefarm.com/"
},
{
  title: "Polki",
  image: "assets/images/polki.png",
  categories: ["Shopify", "eCommerce", "Fashion & Jewellery"],
  tech: ["Shopify"],
  description: "An eCommerce website developed to showcase contemporary jewellery designs and connect customers with artisan-inspired products across India.",
  contribution: "Developed the Shopify store, contributing to the online shopping experience and product presentation.",
  live: "https://polkisarees.com/"
},
{
  title: "Rampal Cycle Store",
  image: "assets/images/rampal-cycle-store.png",
  categories: ["WordPress", "eCommerce", "Retail"],
  tech: ["WordPress", "Elementor", "WooCommerce"],
  description: "An eCommerce website developed for a bicycle store, featuring product listings, bicycle and accessory information and online shopping functionality.",
  contribution: "Developed as part of the team at Quality Zone Infotech, contributing to WordPress website development, Elementor page building and WooCommerce store setup.",
  live: "https://rampalcyclestore.com/",
  wide: true
},
{
  title: "Infinite Innovations Store",
  image: "assets/images/infinite-innovations-store.png",
  categories: ["Shopify", "eCommerce", "Online Retail"],
  tech: ["Shopify"],
  description: "A Shopify eCommerce website developed to showcase products through a modern online store with straightforward navigation and a user-friendly shopping experience.",
  contribution: "Website development and eCommerce store presentation using Shopify.",
  live: "https://www.infinitestore.in/"
},
{
  title: "GurnayaHome",
  image: "assets/images/gurnaya-home.png",
  categories: ["Shopify", "eCommerce", "Home & Living"],
  tech: ["Shopify"],
  description: "A Shopify eCommerce website developed to showcase handcrafted wooden home décor and kitchen essentials, combining artisan-inspired products with a modern shopping experience.",
  contribution: "Developed the Shopify store, contributing to website presentation and online shopping functionality.",
  live: "https://gurnayahome.in/"
},
{
  title: "BPKTKD",
  image: "assets/images/bpktkd.png",
  categories: ["WordPress", "Business Websites", "Sports & Fitness"],
  tech: ["WordPress", "Elementor"],
  description: "A martial arts academy website developed to showcase training programmes, instructors and events through a modern and responsive design.",
  contribution: "Developed the website using WordPress and Elementor, including page building and layout customization.",
  live: "https://bpktkd.com/",
  wide: true
},
{
  title: "Video Content Creator",
  image: "assets/images/video-content-creator.png",
  categories: ["PHP", "Web Development", "Business Websites"],
  tech: ["PHP", "HTML", "CSS"],
  description: "A website designed to help businesses create professional video content, featuring a responsive interface and user-friendly presentation.",
  contribution: "Developed the website using PHP for backend functionality and HTML and CSS for the frontend.",
  live: "https://www.qualityzoneinfotech.com/influencer/"
},
{
  title: "Aurex",
  image: "assets/images/aurex.png",
  categories: ["WordPress", "Business Websites", "Automotive"],
  tech: ["WordPress"],
  description: "A business website developed to promote eco-friendly waterless car wash solutions, showcasing products, sustainability benefits and vehicle care services.",
  contribution: "Developed the website using WordPress, including website setup, content presentation and page customization.",
  live: "https://aurex.vecrep.com/"
},
{
  title: "Neshvastore",
  image: "assets/images/neshvastore.png",
  categories: ["Shopify", "eCommerce", "Online Retail"],
  tech: ["Shopify"],
  description: "A Shopify online store developed to showcase products through a modern and user-friendly shopping experience, with a focus on product presentation and customer convenience.",
  contribution: "Developed the Shopify store, contributing to its online shopping experience and store presentation.",
  live: "https://neshvastore.com/",
  wide: true
},
{
  title: "Big Super Deal",
  image: "assets/images/big-super-deal.png",
  categories: ["Shopify", "eCommerce", "Online Retail"],
  tech: ["Shopify"],
  description: "An eCommerce website developed using Shopify to present a range of products through a responsive online store and convenient shopping experience.",
  contribution: "Built the Shopify store, contributing to website development and online store presentation.",
  live: "https://bigsuperdeal.com/"
},
{
  title: "Conveyor Technology",
  image: "assets/images/conveyor-technology.png",
  categories: ["WordPress", "Business Websites", "Industrial"],
  tech: ["WordPress", "Elementor"],
  description: "An industrial business website developed to showcase products, services, company information and industries served through a professional and responsive layout.",
  contribution: "Developed the WordPress website using Elementor, including page building and layout customization.",
  live: "https://conveyortechnology.in/"
},
{
  title: "MLTMS",
  image: "assets/images/mltms.png",
  categories: ["WordPress", "Business Websites", "Translation Services"],
  tech: ["WordPress", "Elementor"],
  description: "A professional website developed for a translation and interpretation service provider, featuring service information, industry details and team expertise.",
  contribution: "Developed the WordPress website using Elementor, including page building and layout customization.",
  live: "https://www.mltms.org/",
  wide: true
},
{
  title: "Avesent",
  image: "assets/images/avesent.png",
  categories: ["PHP", "Business Websites", "eCommerce"],
  tech: ["PHP", "WordPress"],
  description: "A website developed for a business offering laptop, desktop, printer and accessory rental and sales services, with product information and customer engagement features.",
  contribution: "Developed the website using PHP, including platform functionality, navigation and WordPress-powered blog integration.",
  live: "https://avesent.in/"
},
{
  title: "THE PUCCI",
  image: "assets/images/the-pucci.png",
  categories: ["WordPress", "WooCommerce", "eCommerce"],
  tech: ["WordPress", "WooCommerce", "WPBakery"],
  description: "An eCommerce website developed to showcase luxury products, featuring an online shopping experience and responsive page layouts.",
  contribution: "Developed the website using WordPress and WooCommerce, including page building with WPBakery and eCommerce functionality setup.",
  live: "https://thepucci.com/"
},
{
  title: "Sri Sawariya Jewellers",
  image: "assets/images/sri-sawariya-jewellers.png",
  categories: ["Shopify", "eCommerce", "Jewellery"],
  tech: ["Shopify"],
  description: "An online jewellery store developed using Shopify to showcase traditional and elegant jewellery collections through a responsive shopping experience.",
  contribution: "Built the Shopify website, contributing to store development and product presentation.",
  live: "https://srisawariyajewellers.in/",
  wide: true
},
{
  title: "Movemart",
  image: "assets/images/movemart.png",
  categories: ["Shopify", "eCommerce", "Online Retail"],
  tech: ["Shopify"],
  description: "A Shopify eCommerce website developed to showcase a range of products, including kitchen items, home décor, fashion and electronics, with online shopping functionality.",
  contribution: "Developed the Shopify store, contributing to website setup and eCommerce presentation.",
  live: "https://movemart.store/"
},
{
  title: "Subbazzar",
  image: "assets/images/subbazzar.png",
  categories: ["Shopify", "eCommerce", "Online Retail"],
  tech: ["Shopify"],
  description: "A Shopify online store developed to showcase products through a modern layout, simple navigation and a user-friendly eCommerce experience.",
  contribution: "Developed the Shopify store, contributing to website setup and online shopping presentation.",
  live: "https://subbazaar.in/"
},
{
  title: "CriesnCuddles",
  image: "assets/images/criesn-cuddles.png",
  categories: ["Shopify", "eCommerce", "Baby & Kids"],
  tech: ["Shopify"],
  description: "A Shopify eCommerce website developed for baby care essentials, featuring product collections and a user-friendly online shopping experience.",
  contribution: "Developed the Shopify store, contributing to website presentation and eCommerce functionality.",
  live: "https://criesncuddles.com/",
  wide: true
},
{
  title: "The Divine Home",
  image: "assets/images/the-divine-home.png",
  categories: ["Shopify", "eCommerce", "Home & Lifestyle"],
  tech: ["Shopify"],
  description: "A Shopify eCommerce website developed to showcase products across fashion, home décor, fitness and gadgets through a responsive online shopping platform.",
  contribution: "Developed the Shopify store, contributing to website setup and eCommerce presentation.",
  live: "https://thedivinehome.in/"
},
{
  title: "AAA Interior Worker",
  image: "assets/images/aaa-interior-worker.png",
  categories: ["WordPress", "Business Websites", "Interior Design"],
  tech: ["WordPress"],
  description: "A professional business website developed to showcase interior design services through a responsive and user-friendly layout.",
  contribution: "Developed the website using WordPress, contributing to website setup and service presentation.",
  live: "https://www.aaainteriorworker.com/"
},
{
  title: "Quality Zone Infotech US",
  image: "assets/images/quality-zone-infotech-us.png",
  categories: ["PHP", "Business Websites", "Digital Services"],
  tech: ["PHP"],
  description: "A professional business website developed to showcase digital services, including web development, eCommerce solutions, SEO, digital marketing and mobile app development.",
  contribution: "Developed the website using PHP, including website functionality, responsive layout and service presentation.",
  live: "https://qualityzoneinfotech.us/",
  wide: true
},{
  title: "Element MNM Solution",
  image: "assets/images/element-mnm-solution.png",
  categories: ["WordPress", "Business Websites", "Smart City Solutions"],
  tech: ["WordPress", "Elementor"],
  description: "A business website developed for a company providing smart city project services, featuring service information, interactive elements and a modern, user-friendly layout.",
  contribution: "Developed the WordPress website using Elementor, including page building and layout customization.",
  live: "https://elementalmnmsolutions.com/"
},
{
  title: "College Details",
  image: "assets/images/college-details.png",
  categories: [".NET", "Educational Websites"],
  tech: [".NET"],
  description: "An educational directory website featuring universities, colleges and detailed course information to help prospective students explore education options.",
  contribution: "Contributed educational data and created informative descriptions to improve the website's college and course information.",
  live: "https://collegedetails.in/"
}
];

const filterList = ["All Projects", "WordPress", "WooCommerce", "Shopify", "PHP", "Business Websites", "eCommerce"];

document.documentElement.classList.remove("no-js");

/* ---------- Projects ---------- */
const grid = document.getElementById("projectsGrid");
const filtersEl = document.getElementById("filters");
const emptyEl = document.getElementById("projectsEmpty");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderProjects(filter) {
  const list = filter === "All Projects" ? projects : projects.filter((p) => p.categories.includes(filter));
  grid.innerHTML = list.map((p) => {
    const i = projects.indexOf(p);
    return `
    <article class="project${p.wide ? " project--wide" : ""}">
      <div class="project__inner">
        <div class="project__media">
          <img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" width="1200" height="800">
          <span class="project__cat">${esc(p.categories[0])}</span>
        </div>
        <div class="project__info">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <ul class="project__tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="project__links">
            ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live Website <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}
            <button type="button" data-project="${i}">Project Details <i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");
  emptyEl.hidden = list.length > 0;
}

filtersEl.innerHTML = filterList.map((f, i) =>
  `<button type="button" class="filter${i === 0 ? " active" : ""}" aria-pressed="${i === 0}" data-filter="${f}">${f}</button>`).join("");

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filtersEl.querySelectorAll(".filter").forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
  btn.classList.add("active"); btn.setAttribute("aria-pressed", "true");
  renderProjects(btn.dataset.filter);
});
renderProjects("All Projects");

/* ---------- Project details modal ---------- */
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-project]");
  if (!btn) return;
  const p = projects[btn.dataset.project];
  modalBody.innerHTML = `
    <img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}">
    <div class="modal__content">
      <p class="section-num">${esc(p.categories.join(" · "))}</p>
      <h3 id="modalTitle">${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <h4>My contribution</h4><p>${esc(p.contribution)}</p>
      <h4>Technologies</h4><p>${esc(p.tech.join(", "))}</p>
      ${p.live ? `<p style="margin-top:1.5rem"><a class="btn btn--accent" href="${esc(p.live)}" target="_blank" rel="noopener">Visit Live Website <i class="fa-solid fa-arrow-up-right-from-square"></i></a></p>` : ""}
    </div>`;
  modal.showModal();
});
document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ---------- Mobile menu ---------- */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });

/* ---------- Sticky nav + active link ---------- */
const nav = document.getElementById("nav");
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...navLinks.querySelectorAll('a[href^="#"]')];
function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 10);
  let current = "home";
  for (const s of sections) if (s.getBoundingClientRect().top <= 120) current = s.id;
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Contact form (opens email app via mailto) ---------- */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  [...form.elements].forEach((el) => {
    if (!el.name) return;
    const bad = !el.checkValidity() || !el.value.trim();
    el.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { note.textContent = "Please fill in all fields with a valid email."; return; }
  const d = Object.fromEntries(new FormData(form));
  const body = `Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}`;
  window.location.href = `mailto:rajnandnijaiswal101@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Your email app should open with the message ready — just press send.";
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
