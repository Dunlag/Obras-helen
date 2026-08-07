/* @ds-bundle: {"format":3,"namespace":"MammothStyleDesignSystem_85e763","components":[],"sourceHashes":{"ui_kits/landing/About.jsx":"ffcfbfc71764","ui_kits/landing/App.jsx":"eca4947c4659","ui_kits/landing/Buttons.jsx":"49450f1b825f","ui_kits/landing/ContactModal.jsx":"17bddc5ee202","ui_kits/landing/Cta.jsx":"c105706a0bf5","ui_kits/landing/Faq.jsx":"46f7baa854f1","ui_kits/landing/Footer.jsx":"76cf09b56e4f","ui_kits/landing/Hero.jsx":"2d100914fc2d","ui_kits/landing/Marquee.jsx":"71eea910c0e1","ui_kits/landing/Navbar.jsx":"9c1c5ea9e782","ui_kits/landing/Services.jsx":"19d4fd53a49f","ui_kits/landing/Testimonials.jsx":"312c2f203d7c","ui_kits/landing/Work.jsx":"88d3cc4e2eb3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MammothStyleDesignSystem_85e763 = window.MammothStyleDesignSystem_85e763 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/landing/About.jsx
try { (() => {
// About — "Why work with us": 55% / 1fr asymmetric grid, align-items: end.
function About() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-about",
    id: "about",
    "data-screen-label": "Why Work With Us"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Why work with us"), /*#__PURE__*/React.createElement("div", {
    className: "about__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "about__left"
  }, /*#__PURE__*/React.createElement("p", {
    className: "about__headline"
  }, "Mammoth Murals exists to help brands,", /*#__PURE__*/React.createElement("br", null), "developers, and institutions stand out with", /*#__PURE__*/React.createElement("br", null), "work that lasts. Our obsession with craft,", /*#__PURE__*/React.createElement("br", null), "detail, and bold ideas comes from a simple", /*#__PURE__*/React.createElement("br", null), "belief: great paint should outlive trends", /*#__PURE__*/React.createElement("br", null), "and make a place impossible to forget."), /*#__PURE__*/React.createElement("div", {
    className: "about__cover",
    "aria-label": "Mural on The Cove building"
  })), /*#__PURE__*/React.createElement("div", {
    className: "about__right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "about__aside-img",
    "aria-label": "Artist at work"
  }, /*#__PURE__*/React.createElement("span", {
    className: "about__aside-icon",
    "aria-hidden": "true"
  }, "\uD83C\uDFA8"), /*#__PURE__*/React.createElement("span", {
    className: "about__aside-text"
  }, "Artist at work")))));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/App.jsx
try { (() => {
// App — assembles the full Mammoth landing page + contact modal state.
function App() {
  const [contactOpen, setContactOpen] = React.useState(false);
  const openContact = () => setContactOpen(true);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Navbar, {
    onContact: openContact
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onContact: openContact
  }), /*#__PURE__*/React.createElement(Marquee, null), /*#__PURE__*/React.createElement(Work, null), /*#__PURE__*/React.createElement(Services, {
    onContact: openContact
  }), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(About, null), /*#__PURE__*/React.createElement(Faq, null), /*#__PURE__*/React.createElement(Cta, {
    onContact: openContact
  })), /*#__PURE__*/React.createElement(Footer, null), contactOpen && /*#__PURE__*/React.createElement(ContactModal, {
    onClose: () => setContactOpen(false)
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Buttons.jsx
try { (() => {
// Shared button + avatar primitives
function AvatarChip({
  emoji = "👤"
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "avatar-chip",
    "aria-hidden": "true"
  }, emoji);
}
function PrimaryButton({
  children,
  withAvatar,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "btn-primary",
    onClick: onClick
  }, withAvatar && /*#__PURE__*/React.createElement(AvatarChip, null), /*#__PURE__*/React.createElement("span", null, children));
}
function SecondaryButton({
  children,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "btn-secondary",
    onClick: onClick
  }, children);
}
function ArrowIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 10h12M12 6l4 4-4 4",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
Object.assign(window, {
  AvatarChip,
  PrimaryButton,
  SecondaryButton,
  ArrowIcon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Buttons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/ContactModal.jsx
try { (() => {
// ContactModal — interactive fake "Start your project" form (click-thru demo).
function ContactModal({
  onClose
}) {
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return /*#__PURE__*/React.createElement("div", {
    className: "modal-overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal",
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Start your project"
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal__bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "modal__title"
  }, sent ? "Got It" : "Let's Talk"), /*#__PURE__*/React.createElement("button", {
    className: "modal__close",
    onClick: onClose,
    "aria-label": "Close"
  }, "\xD7")), sent ? /*#__PURE__*/React.createElement("div", {
    className: "modal__sent"
  }, /*#__PURE__*/React.createElement("h3", null, "WE'LL BE", /*#__PURE__*/React.createElement("br", null), "IN TOUCH."), /*#__PURE__*/React.createElement("p", null, "Thanks \u2014 we'll reply within one business day.")) : /*#__PURE__*/React.createElement("form", {
    className: "modal__body",
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Your name"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    placeholder: "Jane Developer",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Email"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    placeholder: "jane@brand.com",
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Tell us about the wall"), /*#__PURE__*/React.createElement("textarea", {
    rows: "3",
    placeholder: "Size, location, vibe, deadline\u2026"
  })), /*#__PURE__*/React.createElement(PrimaryButton, {
    withAvatar: true
  }, "Send Project Brief"))));
}
Object.assign(window, {
  ContactModal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/ContactModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Cta.jsx
try { (() => {
// CTA banner — black with pinstripe, yellow wipe button.
function Cta({
  onContact
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-cta",
    id: "contact",
    "data-screen-label": "CTA Banner"
  }, /*#__PURE__*/React.createElement("p", {
    className: "section-cta__kicker",
    "aria-hidden": "true"
  }, "\u2198 Let's Paint Something"), /*#__PURE__*/React.createElement("h2", {
    className: "section-cta__title"
  }, "LET'S PAINT SOMETHING", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, "UNFORGETTABLE")), /*#__PURE__*/React.createElement("button", {
    className: "section-cta__btn",
    onClick: onContact
  }, /*#__PURE__*/React.createElement("span", null, "Start Your Project"), /*#__PURE__*/React.createElement(ArrowIcon, null)));
}
Object.assign(window, {
  Cta
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Cta.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Faq.jsx
try { (() => {
// FAQ — accordion with OPEN badge + rotating +/× icon. One open at a time.
const FAQS = [{
  q: "How do I share my ideas for a custom project?",
  a: "You can reach out via our contact form or email with as much detail as you like — photos, sketches, mood boards, brand guidelines. We handle everything from rough concepts to complete designs, and we'll walk you through the process every step of the way."
}, {
  q: "Can I collaborate with Mammoth Murals on a unique project?",
  a: "Absolutely. We love collaborating with local artists, brand agencies, architects, and developers. If you have a vision that needs a skilled hand, let's talk."
}, {
  q: "Do you require a deposit for your services?",
  a: "Yes, we require a 50% deposit to begin work on any custom project. The remaining balance is due upon completion. We accept major credit cards, ACH transfers, and company checks."
}, {
  q: "Are your signs, murals, and ghost signs water resistant?",
  a: "Yes. We use commercial-grade exterior paints and sealants rated for harsh weather. Properly maintained, our murals and signs are built to last 10–15 years."
}, {
  q: "What is the average turnaround time for a project?",
  a: "Turnaround varies with size and complexity. Small signs take 1–2 weeks; large-scale murals 4–8 weeks from concept approval to completion. We give you a detailed timeline during the proposal phase."
}];
function Faq() {
  const [open, setOpen] = React.useState(0);
  return /*#__PURE__*/React.createElement("section", {
    className: "section-faq",
    id: "faq",
    "data-screen-label": "FAQ"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Got questions?"), /*#__PURE__*/React.createElement("h2", {
    className: "section-heading"
  }, "FREQUENTLY", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "section-heading--outline"
  }, "ASKED"), /*#__PURE__*/React.createElement("br", null), "QUESTIONS"), /*#__PURE__*/React.createElement("div", {
    className: "faq-list",
    role: "list"
  }, FAQS.map((f, i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      className: "faq-item" + (isOpen ? " faq-item--open" : ""),
      key: i,
      role: "listitem"
    }, /*#__PURE__*/React.createElement("button", {
      className: "faq-trigger",
      "aria-expanded": isOpen,
      onClick: () => setOpen(isOpen ? -1 : i)
    }, /*#__PURE__*/React.createElement("div", {
      className: "faq-trigger__left"
    }, /*#__PURE__*/React.createElement("span", {
      className: "faq-badge"
    }, "Open"), /*#__PURE__*/React.createElement("span", {
      className: "faq-trigger__question"
    }, f.q)), /*#__PURE__*/React.createElement("span", {
      className: "faq-trigger__icon",
      "aria-hidden": "true"
    }, "+")), /*#__PURE__*/React.createElement("div", {
      className: "faq-answer"
    }, /*#__PURE__*/React.createElement("div", {
      className: "faq-answer__inner"
    }, f.a)));
  })));
}
Object.assign(window, {
  Faq
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Faq.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Footer.jsx
try { (() => {
// Footer — bordered nav, 3-col info, hyper-massive MAMMOTH/MURALS wordmark
// (each row scaled to fill full width) + hand-drawn punk graffiti overlay.
function Footer() {
  const nav = ["Home", "Work", "About", "Services", "Contact"];
  const footerRef = React.useRef(null);
  React.useEffect(() => {
    const fit = () => {
      const root = footerRef.current;
      if (!root) return;
      const bottom = root.querySelector(".footer__bottom");
      const cw = bottom.clientWidth;
      root.querySelectorAll(".footer__word").forEach(el => {
        el.style.fontSize = "100px";
        const w = el.offsetWidth;
        if (w > 0) el.style.fontSize = 100 * cw / w * 0.999 + "px";
      });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
    [60, 200, 500, 1000].forEach(t => setTimeout(fit, t));
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer",
    "data-screen-label": "Footer",
    ref: footerRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer__top"
  }, /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Footer navigation"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "footer__top-nav"
  }, nav.map(n => /*#__PURE__*/React.createElement("li", {
    key: n
  }, /*#__PURE__*/React.createElement("a", {
    href: "#" + n.toLowerCase()
  }, n)))))), /*#__PURE__*/React.createElement("div", {
    className: "footer__info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer__info-col"
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer__info-label"
  }, "Get in touch"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:andrew@mammothmurals.com"
  }, "andrew@mammothmurals.com"), /*#__PURE__*/React.createElement("address", null, "2816 Crestwood Blvd", /*#__PURE__*/React.createElement("br", null), "Irondale, AL 35210, United States")), /*#__PURE__*/React.createElement("div", {
    className: "footer__info-col footer__info-col--center"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    "aria-label": "Mammoth Murals on Instagram"
  }, "Instagram")), /*#__PURE__*/React.createElement("div", {
    className: "footer__info-col footer__info-col--right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer__info-label"
  }, "Credits"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Website by Huy"), /*#__PURE__*/React.createElement("p", null, "\xA92026 \u2014 All rights reserved"))), /*#__PURE__*/React.createElement("div", {
    className: "footer__bottom",
    "aria-label": "Mammoth Murals \u2014 Never Go Extinct"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer__graffiti",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer__graffiti-text"
  }, "Never go"), /*#__PURE__*/React.createElement("span", {
    className: "footer__graffiti-text footer__graffiti-text--2"
  }, "Extinct")), /*#__PURE__*/React.createElement("div", {
    className: "footer__wordmark-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer__word"
  }, "MAMMOTH")), /*#__PURE__*/React.createElement("div", {
    className: "footer__wordmark-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "footer__word"
  }, "MURALS"))));
}
Object.assign(window, {
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Hero.jsx
try { (() => {
// Hero — yellow, massive H1, sub, showreel "COMING SOON" card, full-width mural.
function Hero({
  onContact
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "hero",
    id: "hero",
    "aria-label": "Hero",
    "data-screen-label": "Hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__inner"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "MURALS THAT MAKE", /*#__PURE__*/React.createElement("br", null), "YOUR BUSINESS", /*#__PURE__*/React.createElement("br", null), "IMPOSSIBLE TO IGNORE."), /*#__PURE__*/React.createElement("div", {
    className: "hero__bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__bottom-left"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero__sub"
  }, "We paint bold, hand-crafted walls for real estate developers and design-driven brands that stop traffic, spark conversation, and turn every space into a landmark."), /*#__PURE__*/React.createElement("div", {
    className: "hero__buttons"
  }, /*#__PURE__*/React.createElement(PrimaryButton, {
    withAvatar: true,
    onClick: onContact
  }, "Book a Discovery Call"), /*#__PURE__*/React.createElement(SecondaryButton, {
    onClick: () => {
      const w = document.getElementById("work");
      if (w) window.scrollTo({
        top: w.getBoundingClientRect().top + window.scrollY - 60,
        behavior: "smooth"
      });
    }
  }, "See Our Work"))), /*#__PURE__*/React.createElement("aside", {
    className: "hero__showreel",
    "aria-label": "Showreel 2023\u20132025"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-thumb"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-grid",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-cell hero__showreel-cell--1"
  }, "\uD83C\uDFA8"), /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-cell hero__showreel-cell--2"
  }, "\uD83D\uDD8C\uFE0F"), /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-cell hero__showreel-cell--3"
  }, "\uD83C\uDFD9\uFE0F"), /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-cell hero__showreel-cell--4"
  }, "\uD83C\uDF06")), /*#__PURE__*/React.createElement("div", {
    className: "hero__showreel-label",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hero__showreel-coming"
  }, "COMING S", /*#__PURE__*/React.createElement("span", {
    className: "hero__showreel-o"
  }, "O"), "ON"), /*#__PURE__*/React.createElement("span", {
    className: "hero__showreel-tag"
  }, "Showreel"))), /*#__PURE__*/React.createElement("p", {
    className: "hero__showreel-caption"
  }, "Showreel (2023\u20132025)")))), /*#__PURE__*/React.createElement("div", {
    className: "hero__mural",
    "aria-label": "Mural photography"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__mural-img",
    role: "img",
    "aria-label": "Hand-painted urban mural"
  })));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Marquee.jsx
try { (() => {
// Marquee — black/yellow continuous scroll, accelerates on hover.
function Marquee() {
  const innerRef = React.useRef(null);
  const items = ["Murals", "Ghost Signs", "Brand Impressions", "Hand-Painted", "25+ Years", "Local Landmarks"];
  const set = d => {
    if (innerRef.current) innerRef.current.style.animationDuration = d;
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "marquee-strip",
    "aria-hidden": "true",
    onMouseEnter: () => set("8s"),
    onMouseLeave: () => set("20s")
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee-inner",
    ref: innerRef
  }, [...items, ...items, ...items].map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, t))));
}
Object.assign(window, {
  Marquee
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Marquee.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Navbar.jsx
try { (() => {
// Navbar — yellow bar, black logo box, bordered center nav, avatar CTA.
// Hides on scroll-down, reveals on scroll-up (past 200px).
function Navbar({
  onContact
}) {
  const [hidden, setHidden] = React.useState(false);
  React.useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY && y > 200) setHidden(true);else setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["Work", "About", "Services"];
  return /*#__PURE__*/React.createElement("header", {
    className: "navbar" + (hidden ? " navbar--hidden" : ""),
    "data-screen-label": "Navbar"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    className: "navbar__logo",
    "aria-label": "Mammoth Murals \u2014 home"
  }, "Mammoth Murals"), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Main navigation"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "navbar__nav"
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#" + l.toLowerCase()
  }, l))))), /*#__PURE__*/React.createElement("button", {
    className: "navbar__cta",
    onClick: onContact,
    "aria-label": "Chat with us"
  }, /*#__PURE__*/React.createElement(AvatarChip, null), /*#__PURE__*/React.createElement("span", null, "Chat With Us")));
}
Object.assign(window, {
  Navbar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Navbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Services.jsx
try { (() => {
// Services — blue section, list with left-to-right black wipe hover.
const SERVICES = [{
  num: "01.",
  name: "MURALS",
  emoji: "🎨"
}, {
  num: "02.",
  name: "SIGNS",
  emoji: "🔤"
}, {
  num: "03.",
  name: "GHOST SIGNS",
  emoji: "👻"
}];
function Services({
  onContact
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-services",
    id: "services",
    "data-screen-label": "Services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "services-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Here's how we help you"), /*#__PURE__*/React.createElement("h2", {
    className: "section-heading"
  }, "SERVICES")), /*#__PURE__*/React.createElement("div", {
    className: "services-stat"
  }, /*#__PURE__*/React.createElement("p", {
    className: "services-stat__num"
  }, "25+"), /*#__PURE__*/React.createElement("p", {
    className: "services-stat__label"
  }, "Years turning clients'", /*#__PURE__*/React.createElement("br", null), "walls into landmarks"))), /*#__PURE__*/React.createElement("p", {
    className: "services-body"
  }, "Here's how we help you transform empty walls into local landmarks and lasting brand impressions."), /*#__PURE__*/React.createElement("ul", {
    className: "service-list",
    "aria-label": "Our services"
  }, SERVICES.map(s => /*#__PURE__*/React.createElement("li", {
    className: "service-item",
    key: s.num
  }, /*#__PURE__*/React.createElement("span", {
    className: "service-item__num",
    "aria-hidden": "true"
  }, s.num), /*#__PURE__*/React.createElement("h3", {
    className: "service-item__name"
  }, s.name), /*#__PURE__*/React.createElement("div", {
    className: "service-item__thumb",
    "aria-hidden": "true"
  }, s.emoji)))), /*#__PURE__*/React.createElement("div", {
    className: "services-footer"
  }, /*#__PURE__*/React.createElement(PrimaryButton, {
    onClick: onContact
  }, "Learn About Our Services \u2192\u2192\u2192")));
}
Object.assign(window, {
  Services
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Testimonials.jsx
try { (() => {
// Testimonials — separated cards (gaps), each: dashed-border photo, quote, name + blue role.
const TESTIMONIALS = [{
  photo: "radial-gradient(circle at 50% 38%,#e8b48a 0 16%,transparent 38%),linear-gradient(150deg,#caa07a,#7a5038 70%,#3a2418)",
  text: "Andrew and Shane turn rough ideas into extraordinary murals. They consistently exceed expectations.",
  name: "Olivia (Harris) Jenks",
  role: "Project Supervisor at North Italia"
}, {
  photo: "linear-gradient(140deg,#3a4a55,#1c2730 60%,#0e1418)",
  text: "Mammoth transformed our vision into a bold storefront that stops people in their tracks. The process was seamless and the execution was flawless.",
  name: "Birmingham Tattoo Company",
  role: "Client at Birmingham Tattoo Company"
}, {
  photo: "radial-gradient(circle at 55% 45%,#9ec6e0 0 20%,transparent 44%),linear-gradient(140deg,#2b6ea5,#173a5e)",
  text: "Andrew and the team brought Avondale's story to life with precision and energy. Every detail was perfect and the project was completed on time.",
  name: "Thornton Ratliff",
  role: "Founder at SRV Housing Partners"
}];
function TestimonialCard({
  t
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "testimonial-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "testimonial-card__photo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "testimonial-card__photo-inner",
    style: {
      background: t.photo
    },
    "aria-label": t.name
  })), /*#__PURE__*/React.createElement("p", {
    className: "testimonial-card__text"
  }, "\"", t.text, "\""), /*#__PURE__*/React.createElement("p", {
    className: "testimonial-card__name"
  }, t.name), /*#__PURE__*/React.createElement("p", {
    className: "testimonial-card__role"
  }, t.role));
}
function Testimonials() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-testimonials",
    id: "testimonials",
    "data-screen-label": "Testimonials"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Real words, real clients"), /*#__PURE__*/React.createElement("h2", {
    className: "section-heading"
  }, "\"TESTIMONIALS\""), /*#__PURE__*/React.createElement("p", {
    className: "section-desc"
  }, "Real words from real clients who made their mark."), /*#__PURE__*/React.createElement("div", {
    className: "testimonials-grid"
  }, TESTIMONIALS.map((t, i) => /*#__PURE__*/React.createElement(TestimonialCard, {
    key: i,
    t: t
  }))));
}
Object.assign(window, {
  Testimonials
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Testimonials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Work.jsx
try { (() => {
// Work — 49vw spray-cloud header + 3×2 duotone-hover grid + view-all CTA.
const WORK_ITEMS = [{
  emoji: "🎨",
  grad: "linear-gradient(135deg,#1a1a2e,#16213e 40%,#0f3460)",
  tag: "Murals · 2025",
  title: "Girl with the Pearl Earring"
}, {
  emoji: "🖌️",
  grad: "linear-gradient(135deg,#2d1b69,#11998e)",
  tag: "Ghost Signs · 2024",
  title: "Southeast Heritage"
}, {
  emoji: "🏙️",
  grad: "linear-gradient(135deg,#e8271a,#ff6b6b)",
  tag: "Signs · 2024",
  title: "Cheesecake Factory"
}, {
  emoji: "🌿",
  grad: "linear-gradient(135deg,#134e5e,#71b280)",
  tag: "Murals · 2025",
  title: "Nature District"
}, {
  emoji: "🍜",
  grad: "linear-gradient(135deg,#373b44,#4286f4)",
  tag: "Signs · 2023",
  title: "North Italia"
}, {
  emoji: "🔴",
  grad: "linear-gradient(135deg,#c94b4b,#4b134f)",
  tag: "Murals · 2025",
  title: "Urban Canvas"
}];
function WorkCard({
  item
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "work-card",
    tabIndex: "0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-card__media"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-card__img",
    style: {
      background: item.grad
    },
    "aria-label": item.title
  }, item.emoji), /*#__PURE__*/React.createElement("div", {
    className: "work-card__duo",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "work-card__dot tl"
  }), /*#__PURE__*/React.createElement("span", {
    className: "work-card__dot tr"
  }), /*#__PURE__*/React.createElement("span", {
    className: "work-card__dot bl"
  }), /*#__PURE__*/React.createElement("span", {
    className: "work-card__dot br"
  })), /*#__PURE__*/React.createElement("div", {
    className: "work-card__cap"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "work-card__title"
  }, item.title), /*#__PURE__*/React.createElement("div", {
    className: "work-card__meta"
  }, item.tag.split(" · ").map(m => /*#__PURE__*/React.createElement("span", {
    className: "work-card__chip",
    key: m
  }, m))), /*#__PURE__*/React.createElement("span", {
    className: "work-card__arrow",
    "aria-hidden": "true"
  }, "\u2192")));
}
function Work() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-work",
    id: "work",
    "data-screen-label": "Our Work"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-heading-display",
    "aria-hidden": "true"
  }, "OUR\xA0WORK"), /*#__PURE__*/React.createElement("p", {
    className: "work-header__text"
  }, "Don't let blank walls waste potential. See how our clients turn empty space into buzz, foot traffic, and business results.")), /*#__PURE__*/React.createElement("div", {
    className: "work-grid-wrapper"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-grid",
    role: "list"
  }, WORK_ITEMS.map((it, i) => /*#__PURE__*/React.createElement(WorkCard, {
    key: i,
    item: it
  }))), /*#__PURE__*/React.createElement("div", {
    className: "work-cta"
  }, /*#__PURE__*/React.createElement("p", {
    className: "work-cta__label"
  }, "VIEW ALL WORK ", /*#__PURE__*/React.createElement("sup", {
    className: "work-cta__count"
  }, "(6)")), /*#__PURE__*/React.createElement("div", {
    className: "work-cta__arrows",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("button", {
    className: "arrow-btn",
    "aria-label": "Previous"
  }, "\u2190"), /*#__PURE__*/React.createElement("button", {
    className: "arrow-btn",
    "aria-label": "Next"
  }, "\u2192"), /*#__PURE__*/React.createElement("button", {
    className: "arrow-btn",
    "aria-label": "Next"
  }, "\u2192")))));
}
Object.assign(window, {
  Work
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Work.jsx", error: String((e && e.message) || e) }); }

})();
