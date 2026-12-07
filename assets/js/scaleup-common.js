(function () {
  "use strict";

  var logoSrc = "assets/data/Logo.jpg";
  var companyName = "ScaleUp";
  var companySuffix = "Marketing LLC";
  var contactEmail = "support@scaleupmarketing.llc";
  var contactPhone = "505-226-9189";
  var contactPhoneHref = "+5052269189";

  var mainMenu = [
    ["Home", "index.html"],
    ["Services", "services.html"],
    ["Contact", "contact.html"]
  ];

  var serviceLinks = [
    ["Website Design", "website-design.html"],
    ["SEO Google", "seo.html"],
    ["Content Writing", "content-writing.html"],
    ["Social Media Management", "social-media.html"],
    ["Video Marketing", "video.html"],
    ["Paid Marketing", "paid-marketing.html"],
    ["Branding", "branding.html"]
  ];

  function normalizePath(path) {
    var value = (path || "").split("/").pop() || "index.html";
    return value === "" ? "index.html" : value;
  }

  function isCurrent(href) {
    return normalizePath(window.location.pathname) === normalizePath(href);
  }

  function logoInnerHtml() {
    return [
      '<span class="su-logo-mark" aria-hidden="true"><img alt="" src="' + logoSrc + '"/></span>',
      '<span class="su-logo-text">',
      '<span class="su-logo-name">' + companyName + '</span>',
      '<span class="su-logo-company">' + companySuffix + '</span>',
      "</span>"
    ].join("");
  }

  function logoLinkHtml(extraClass) {
    return '<a class="su-logo-link ' + (extraClass || "") + '" href="index.html" aria-label="' + companyName + ' ' + companySuffix + '">' + logoInnerHtml() + "</a>";
  }

  function enhanceLogos() {
    var logos = Array.prototype.slice.call(document.querySelectorAll('img[src*="assets/data/Logo.jpg"]'));

    logos.forEach(function (img) {
      if (img.closest(".su-logo-link, .su-logo-lockup")) {
        return;
      }

      var anchor = img.closest("a");
      if (anchor && anchor.contains(img)) {
        anchor.classList.add("su-logo-link");
        if (!anchor.getAttribute("href")) {
          anchor.setAttribute("href", "index.html");
        }
        anchor.setAttribute("aria-label", companyName + " " + companySuffix);
        anchor.innerHTML = logoInnerHtml();
        return;
      }

      var wrapper = document.createElement("a");
      wrapper.className = "su-logo-link su-logo-lockup";
      wrapper.setAttribute("href", "index.html");
      wrapper.setAttribute("aria-label", companyName + " " + companySuffix);
      wrapper.innerHTML = logoInnerHtml();
      img.replaceWith(wrapper);
    });
  }

  function footerHtml() {
    return [
      '<footer class="su-footer" data-scaleup-footer>',
      '<div class="su-footer__inner">',
      '<div class="su-footer__brand">',
      logoLinkHtml("su-footer__logo"),
      "<p>ScaleUp Marketing LLC helps businesses build websites, SEO, content, advertising, and brand systems with clear goals, measurable progress, and a focus on the customers who matter most.</p>",
      "</div>",
      '<nav class="su-footer__nav" aria-label="Service">',
      '<h3 class="su-footer__title">Services</h3>',
      '<ul class="su-footer__list">',
      serviceLinks.map(function (item) {
        return '<li><a href="' + item[1] + '">' + item[0] + "</a></li>";
      }).join(""),
      "</ul>",
      "</nav>",
      '<div class="su-footer__contact">',
      '<h3 class="su-footer__title">Contact</h3>',
      '<a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>',
      '<a href="mailto:' + contactEmail + '">' + contactEmail + '</a>',
      '<span><strong>Address</strong><br/>1209 MOUNTAIN ROAD PL NE STE N ALBUQUERQUE, NM 87110</span>',
      "</div>",
      '<div class="su-footer__newsletter">',
      '<h3 class="su-footer__title">Get a Consultation</h3>',
      "<p>Leave your email to receive marketing ideas suited to your current stage of growth.</p>",
      '<form class="su-footer__newsletter-form" data-scaleup-newsletter>',
      '<input name="name" autocomplete="name" placeholder="Full name" type="text"/>',
      '<input name="email" autocomplete="email" placeholder="Your email" required type="email"/>',
      '<button type="submit">Sign up</button>',
      "</form>",
      "</div>",
      "</div>",
      '<div class="su-footer__bottom">',
      '<div class="su-footer__attribution">',
      "<p>Copyright © " + new Date().getFullYear() + " ScaleUp Marketing LLC. All rights reserved.</p>",
      '<p class="su-footer__credit">This website is built and maintained by <a href="https://kruzoservice.com" target="_blank" rel="noopener" title="Kruzo Service - website design and maintenance">Kruzo Service</a></p>',
      "</div>",
      '<div class="su-footer__legal">',
      '<a href="privacy-policy.html">Privacy Policy</a>',
      '<a href="terms-conditions.html">Terms of Use</a>',
      '<a href="contact.html">Contact</a>',
      "</div>",
      "</div>",
      "</footer>"
    ].join("");
  }

  function renderFooter() {
    var footers = Array.prototype.slice.call(document.querySelectorAll("footer.elementor-location-footer"));
    var rendered = Array.prototype.slice.call(document.querySelectorAll("footer[data-scaleup-footer]"));

    rendered.slice(1).forEach(function (footer) {
      footer.remove();
    });

    if (rendered.length) {
      footers.forEach(function (footer) {
        footer.remove();
      });
      return;
    }

    if (!footers.length) {
      return;
    }

    var template = document.createElement("template");
    template.innerHTML = footerHtml();
    footers[0].replaceWith(template.content.firstElementChild);
    footers.slice(1).forEach(function (footer) {
      footer.remove();
    });
  }

  function syncMenu() {
    var menu = document.querySelector(".black-raven-menu .br-menu");
    if (menu) {
      menu.innerHTML = '<ul>' + mainMenu.map(function (item) {
        var active = isCurrent(item[1]) ? ' aria-current="page"' : "";
        return '<li><a href="' + item[1] + '"' + active + ">" + item[0] + "</a></li>";
      }).join("") + "</ul>";
    }

    var social = document.querySelector(".black-raven-menu .social-menu-wrapper");
    if (social) {
      social.innerHTML = "";
    }
  }

  function contactFormHtml() {
    return [
      '<form aria-label="ScaleUp contact form" class="su-contact-form" data-scaleup-contact-form id="contact_us_form" method="post">',
      '<div class="su-contact-form__grid">',
      '<div class="su-contact-form__field"><label for="su-name">Name</label><input id="su-name" name="name" autocomplete="name" placeholder="John Doe" required type="text"/></div>',
      '<div class="su-contact-form__field"><label for="su-phone">Phone</label><input id="su-phone" name="phone" autocomplete="tel" placeholder="(555) 123-4567" required type="tel"/></div>',
      '<div class="su-contact-form__field su-contact-form__field--wide"><label for="su-email">Email</label><input id="su-email" name="email" autocomplete="email" placeholder="john@example.com" required type="email"/></div>',
      '<label class="su-contact-form__sms su-contact-form__field--wide"><input id="su-confirm" name="sms_consent" required type="checkbox" value="yes"/><span>I agree to receive SMS messages from ScaleUp Marketing LLC regarding customer support and service updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.</span></label>',
      '<p class="su-contact-form__policy su-contact-form__field--wide">View <a href="privacy-policy.html">Privacy Policy</a> and <a href="terms-conditions.html">Terms of Use</a></p>',
      '<div class="su-contact-form__actions su-contact-form__field--wide"><button type="submit">Submit</button><span class="su-contact-form__status" hidden>Successfully sent.</span></div>',
      "</div>",
      "</form>"
    ].join("");
  }

  function renderContactForm() {
    var form = document.querySelector("#contact_us_form");
    if (!form || form.matches("[data-scaleup-contact-form]")) {
      return;
    }

    var template = document.createElement("template");
    template.innerHTML = contactFormHtml();
    form.replaceWith(template.content.firstElementChild);
  }

  function wireForms() {
    var contact = document.querySelector("[data-scaleup-contact-form]");
    if (contact && !contact.dataset.bound) {
      contact.dataset.bound = "true";
      contact.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!contact.checkValidity()) {
          contact.reportValidity();
          return;
        }
        var status = contact.querySelector(".su-contact-form__status");
        if (status) {
          status.hidden = false;
        }
        alert("Successfully sent.");
        contact.reset();
      });
    }

    Array.prototype.slice.call(document.querySelectorAll("[data-scaleup-newsletter]")).forEach(function (form) {
      if (form.dataset.bound) {
        return;
      }
      form.dataset.bound = "true";
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        alert("Registration successful.");
        form.reset();
      });
    });
  }

  function compactHomeServiceCards(section) {
    var summaries = {
      "website-design.html": "Professional, SEO-ready websites built for stronger user experience and conversion.",
      "seo.html": "Search optimization that helps customers find you when they need a solution.",
      "paid-marketing.html": "Cross-platform advertising with clear budgets, tracking, and performance optimization.",
      "social-media.html": "Consistent brand presence across the social channels your audience uses.",
      "video.html": "Concise, clear video content that builds trust and communicates your message.",
      "content-writing.html": "Clear, on-brand content that helps customers make confident decisions.",
      "branding.html": "Distinct brand identity systems that are clear, memorable, and easy to recognize."
    };

    Array.prototype.slice.call(section.querySelectorAll(".elementor-column")).forEach(function (card) {
      var headingLink = card.querySelector(".elementor-widget-heading a[href]");
      if (!headingLink) {
        return;
      }

      var href = normalizePath(headingLink.getAttribute("href"));
      var summary = summaries[href];
      if (!summary) {
        card.classList.add("su-services-card--cta");
        return;
      }

      card.classList.add("su-services-card");
      var text = card.querySelector(".elementor-widget-text-editor .elementor-widget-container");
      if (!text) {
        return;
      }

      text.innerHTML = '<p>' + summary + '</p><a href="' + href + '">View details -></a>';
    });
  }

  function fixServiceSections() {
    Array.prototype.slice.call(document.querySelectorAll(".elementor-element-b949d07")).forEach(function (section) {
      section.classList.remove("elementor-sticky", "elementor-sticky--effects", "elementor-section-height-full");
      section.style.position = "relative";
      section.style.top = "auto";
      section.style.bottom = "auto";
      section.style.transform = "none";
      if (section.classList.contains("elementor-sticky__spacer")) {
        section.style.display = "none";
      }

      var rows = Array.prototype.slice.call(section.querySelectorAll(".elementor-element-714fc7d, .elementor-element-9b42811"));
      var primaryRow = rows[0];
      var primaryContainer = primaryRow ? primaryRow.querySelector(".elementor-container") : null;
      var secondaryRow = rows[1];
      var secondaryContainer = secondaryRow ? secondaryRow.querySelector(".elementor-container") : null;

      if (primaryContainer) {
        primaryContainer.classList.add("su-services-grid");
      }

      if (primaryContainer && secondaryContainer && !section.dataset.servicesMerged) {
        Array.prototype.slice.call(secondaryContainer.children).forEach(function (item) {
          primaryContainer.appendChild(item);
        });
        secondaryRow.style.display = "none";
        secondaryRow.setAttribute("aria-hidden", "true");
        section.dataset.servicesMerged = "true";
      }

      Array.prototype.slice.call(section.querySelectorAll(".elementor-element-714fc7d > .elementor-container, .elementor-element-9b42811 > .elementor-container")).forEach(function (container) {
        container.style.setProperty("display", "flex", "important");
        container.style.setProperty("flex-wrap", "wrap", "important");
        container.style.setProperty("gap", "24px", "important");
        container.style.setProperty("align-items", "stretch", "important");
        container.style.setProperty("justify-content", "center", "important");
      });

      Array.prototype.slice.call(section.querySelectorAll(".elementor-element-714fc7d, .elementor-element-9b42811")).forEach(function (row) {
        row.style.setProperty("padding-left", "0", "important");
        row.style.setProperty("padding-right", "0", "important");
      });

      Array.prototype.slice.call(section.querySelectorAll(".elementor-column")).forEach(function (column) {
        column.style.setProperty("width", "auto", "important");
        column.style.setProperty("max-width", "none", "important");
        column.style.setProperty("display", "flex", "important");
      });

      Array.prototype.slice.call(section.querySelectorAll(".elementor-widget-wrap")).forEach(function (wrap) {
        wrap.style.setProperty("margin", "0", "important");
        wrap.style.setProperty("width", "100%", "important");
      });

      compactHomeServiceCards(section);
    });
  }

  function renderLegalPages() {
    var page = normalizePath(window.location.pathname);
    var article = document.querySelector("main article");
    if (!article || (page !== "privacy-policy.html" && page !== "terms-conditions.html")) {
      return;
    }

    var privacy = [
      '<div class="su-legal">',
      "<h1>Privacy Policy</h1>",
      "<p>ScaleUp Marketing LLC respects the privacy of our customers and website visitors. This policy explains what information we collect, how we use it, and how you may request updates or changes.</p>",
      "<h2>1. Information We Collect</h2>",
      "<p>When you submit a contact form, request a consultation, or communicate with ScaleUp Marketing LLC, we may collect your name, email address, phone number, company name, service needs, and any details you choose to share with us.</p>",
      "<p>Our website may also collect limited technical data such as browser type, pages visited, and access time to improve performance, user experience, and security.</p>",
      "<h2>2. How We Use Information</h2>",
      "<ul><li>To contact you about consultations, quotes, or support requests.</li><li>To recommend marketing solutions that fit your business goals.</li><li>To improve our website content, service quality, and customer care process.</li><li>To send updates when you have agreed to receive emails or text messages.</li></ul>",
      "<h2>3. Sharing Information</h2>",
      "<p>ScaleUp Marketing LLC does not sell your personal information. We only share information when necessary to deliver services, comply with legal requirements, or work with technical service providers within an appropriate scope.</p>",
      "<p>Your consent to receive SMS messages, emails, or other contact from us is never sold, rented, or shared with third parties for their own marketing purposes.</p>",
      "<p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</p>",
      "<p>SMS consent is not shared with third parties or affiliates for marketing purposes.</p>",
      "<p>Mobile phone numbers and SMS opt-in data will not be sold, rented, or shared with any third party for promotional or marketing use.</p>",
      "<h2>4. Security and Retention</h2>",
      "<p>We apply reasonable safeguards to protect data against unauthorized access, loss, or misuse. Information is retained only for as long as needed for consulting, support, accounting, or legal compliance purposes.</p>",
      "<h2>5. Your Rights</h2>",
      "<p>You may request access to, correction of, deletion of, or marketing opt-out for your personal information to the extent permitted by applicable law.</p>",
      "<h2>6. Contact</h2>",
      '<p>If you have any privacy-related questions, please email <a href="mailto:' + contactEmail + '">' + contactEmail + '</a> or call <a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>.</p>',
      "</div>"
    ].join("");

    var terms = [
      '<div class="su-legal">',
      "<h1>Terms of Use</h1>",
      "<p>By accessing this website or submitting information to ScaleUp Marketing LLC, you agree to the terms below. This content is written in plain language so you can clearly understand your rights and responsibilities.</p>",
      "<h2>1. Website Use</h2>",
      "<p>This website provides information about marketing services, website design, SEO, content, advertising, social media, video, and branding. You may not use the website for unlawful activity, to disrupt systems, or to infringe the rights of others.</p>",
      "<h2>2. Information You Provide</h2>",
      "<p>When submitting a form, you must provide accurate information so ScaleUp Marketing LLC can contact you and respond appropriately. You are responsible for the content you submit through the website.</p>",
      "<h2>3. Consultations, Quotes, and Service Agreements</h2>",
      "<p>Information on this website is for general introduction purposes only. Project scope, timeline, pricing, and specific commitments will be confirmed in a separate quote, proposal, or service agreement between the parties.</p>",
      "<h2>4. Intellectual Property</h2>",
      "<p>The logos, content, images, layout, and materials on this website belong to ScaleUp Marketing LLC or the relevant licensors. You may not copy, modify, or reuse them for commercial purposes without prior written permission.</p>",
      "<h2>5. Limitation of Liability</h2>",
      "<p>ScaleUp Marketing LLC strives to keep website information accurate and the site operating reliably, but we do not guarantee that the website will be error-free in every circumstance or suitable for every specific purpose. We are not liable for damages resulting from misuse of the information on this website.</p>",
      "<h2>6. Messages and Email</h2>",
      "<p>If you provide a phone number or email address, ScaleUp Marketing LLC may contact you to respond to your request, share consultation details, or send relevant updates. You may opt out at any time.</p>",
      "<h2>7. Changes to These Terms</h2>",
      "<p>ScaleUp Marketing LLC may update these terms when necessary. The revised version becomes effective once published on the website.</p>",
      "<h2>8. Contact</h2>",
      '<p>If you have any questions about these terms of use, please email <a href="mailto:' + contactEmail + '">' + contactEmail + '</a> or call <a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>.</p>',
      "</div>"
    ].join("");

    article.innerHTML = page === "privacy-policy.html" ? privacy : terms;
  }

  function polishText() {
    var replacements = {};

    var nodes = Array.prototype.slice.call(document.querySelectorAll("h1, h2, h3, h4, h5, a, button, p, span, div"));
    nodes.forEach(function (node) {
      if (node.closest(".su-logo-link, .su-logo-lockup, .su-footer, script, style")) {
        return;
      }
      if (node.children.length > 0 && node.tagName.toLowerCase() === "div") {
        return;
      }
      var normalized = (node.textContent || "").replace(/\s+/g, " ").trim();
      if (!replacements[normalized]) {
        return;
      }
      node.textContent = replacements[normalized];
    });
  }

  function init() {
    renderFooter();
    renderContactForm();
    syncMenu();
    fixServiceSections();
    renderLegalPages();
    polishText();
    enhanceLogos();
    wireForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
