(function () {
  "use strict";

  var logoSrc = "assets/data/Logo.jpg";
  var companyName = "Scale Up";
  var companySuffix = "Solutions LLC";
  var contactEmail = "contact@scaleup.vn";
  var contactPhone = "+1 (555) 123-4567";
  var contactPhoneHref = "+15551234567";

  var mainMenu = [
    ["Trang chủ", "index.html"],
    ["Dịch vụ", "services.html"],
    ["Liên hệ", "contact.html"]
  ];

  var serviceLinks = [
    ["Thiết kế website", "website-design.html"],
    ["SEO Google", "seo.html"],
    ["Sản xuất nội dung", "content-writing.html"],
    ["Quản trị mạng xã hội", "social-media.html"],
    ["Video marketing", "video.html"],
    ["Quảng cáo trả phí", "paid-marketing.html"],
    ["Xây dựng thương hiệu", "branding.html"]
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
      "<p>Scale Up Solutions LLC đồng hành cùng doanh nghiệp Việt xây dựng website, SEO, nội dung, quảng cáo và thương hiệu theo hướng rõ mục tiêu, dễ đo lường và tập trung vào nhóm khách hàng thực sự phù hợp.</p>",
      "</div>",
      '<nav class="su-footer__nav" aria-label="Dịch vụ">',
      '<h3 class="su-footer__title">Dịch vụ</h3>',
      '<ul class="su-footer__list">',
      serviceLinks.map(function (item) {
        return '<li><a href="' + item[1] + '">' + item[0] + "</a></li>";
      }).join(""),
      "</ul>",
      "</nav>",
      '<div class="su-footer__contact">',
      '<h3 class="su-footer__title">Liên hệ</h3>',
      '<a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>',
      '<a href="mailto:' + contactEmail + '">' + contactEmail + '</a>',
      '<span><strong>Chi nhánh Hồ Chí Minh</strong><br/>Quận 1, Thành phố Hồ Chí Minh</span>',
      '<span><strong>Chi nhánh Hà Nội</strong><br/>Quận Hoàn Kiếm, Thủ đô Hà Nội</span>',
      "</div>",
      '<div class="su-footer__newsletter">',
      '<h3 class="su-footer__title">Nhận tư vấn</h3>',
      "<p>Để lại email để nhận gợi ý marketing phù hợp với giai đoạn hiện tại của doanh nghiệp.</p>",
      '<form class="su-footer__newsletter-form" data-scaleup-newsletter>',
      '<input name="name" autocomplete="name" placeholder="Họ và tên" type="text"/>',
      '<input name="email" autocomplete="email" placeholder="Email của bạn" required type="email"/>',
      '<button type="submit">Đăng ký</button>',
      "</form>",
      "</div>",
      "</div>",
      '<div class="su-footer__bottom">',
      "<p>© 2026 Scale Up Solutions LLC. Tất cả quyền được bảo lưu.</p>",
      '<div class="su-footer__legal">',
      '<a href="privacy-policy.html">Chính sách bảo mật</a>',
      '<a href="terms-conditions.html">Điều khoản sử dụng</a>',
      '<a href="contact.html">Liên hệ</a>',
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
      '<form aria-label="Form liên hệ Scale Up" class="su-contact-form" data-scaleup-contact-form id="contact_us_form" method="post">',
      '<div class="su-contact-form__grid">',
      '<div class="su-contact-form__field"><label for="su-name">Tên</label><input id="su-name" name="name" autocomplete="name" placeholder="John Doe" required type="text"/></div>',
      '<div class="su-contact-form__field"><label for="su-phone">Số điện thoại</label><input id="su-phone" name="phone" autocomplete="tel" placeholder="(555) 123-4567" required type="tel"/></div>',
      '<div class="su-contact-form__field su-contact-form__field--wide"><label for="su-email">Email</label><input id="su-email" name="email" autocomplete="email" placeholder="john@example.com" required type="email"/></div>',
      '<label class="su-contact-form__sms su-contact-form__field--wide"><input id="su-confirm" name="confirm" type="checkbox"/><span>Tôi đồng ý nhận tin nhắn SMS từ Scale Up Solutions LLC về hỗ trợ khách hàng và cập nhật dịch vụ. Tần suất tin nhắn có thể thay đổi. Có thể phát sinh phí tin nhắn và dữ liệu. Trả lời STOP để hủy nhận tin hoặc HELP để được hỗ trợ.</span></label>',
      '<p class="su-contact-form__policy su-contact-form__field--wide">Xem <a href="privacy-policy.html">Chính sách bảo mật</a> và <a href="terms-conditions.html">Điều khoản sử dụng</a></p>',
      '<div class="su-contact-form__actions su-contact-form__field--wide"><button type="submit">Gửi thông tin</button><span class="su-contact-form__status" hidden>Đã gửi thành công.</span></div>',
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
        alert("Đã gửi thành công.");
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
        alert("Đã đăng ký thành công.");
        form.reset();
      });
    });
  }

  function compactHomeServiceCards(section) {
    var summaries = {
      "website-design.html": "Website chuyên nghiệp, chuẩn SEO, tối ưu trải nghiệm và hỗ trợ tăng chuyển đổi.",
      "seo.html": "Tối ưu tìm kiếm để khách hàng dễ thấy bạn đúng lúc họ cần giải pháp.",
      "paid-marketing.html": "Quảng cáo đa nền tảng, rõ ngân sách, dễ theo dõi và tối ưu hiệu quả.",
      "social-media.html": "Xây dựng hình ảnh thương hiệu nhất quán trên các kênh mạng xã hội.",
      "video.html": "Video ngắn gọn, dễ hiểu, giúp truyền tải thông điệp và tăng độ tin cậy.",
      "content-writing.html": "Nội dung rõ ý, đúng giọng thương hiệu và hỗ trợ khách hàng ra quyết định.",
      "branding.html": "Xây dựng nhận diện thương hiệu rõ ràng, khác biệt và dễ ghi nhớ."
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

      text.innerHTML = '<p>' + summary + '</p><a href="' + href + '">Xem chi tiết →</a>';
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
      "<h1>Chính sách bảo mật</h1>",
      "<p>Scale Up Solutions LLC tôn trọng quyền riêng tư của khách hàng và khách truy cập website. Chính sách này giải thích rõ chúng tôi thu thập thông tin nào, dùng vào việc gì và bạn có thể yêu cầu điều chỉnh ra sao.</p>",
      "<h2>1. Thông tin chúng tôi thu thập</h2>",
      "<p>Khi bạn gửi form liên hệ, đăng ký tư vấn hoặc trao đổi với Scale Up, chúng tôi có thể thu thập họ tên, email, số điện thoại, tên công ty, nhu cầu dịch vụ và nội dung bạn chủ động cung cấp.</p>",
      "<p>Website cũng có thể ghi nhận một số dữ liệu kỹ thuật cơ bản như trình duyệt, trang đã xem và thời điểm truy cập để cải thiện trải nghiệm và bảo mật.</p>",
      "<h2>2. Cách chúng tôi sử dụng thông tin</h2>",
      "<ul><li>Liên hệ lại để tư vấn, báo giá hoặc hỗ trợ yêu cầu của bạn.</li><li>Đề xuất giải pháp marketing phù hợp với mục tiêu kinh doanh.</li><li>Cải thiện nội dung website, chất lượng dịch vụ và quy trình chăm sóc khách hàng.</li><li>Gửi thông tin cập nhật khi bạn đồng ý nhận email hoặc tin nhắn.</li></ul>",
      "<h2>3. Chia sẻ thông tin</h2>",
      "<p>Scale Up không bán thông tin cá nhân của bạn. Chúng tôi chỉ chia sẻ thông tin khi cần thiết để vận hành dịch vụ, tuân thủ pháp luật hoặc làm việc với nhà cung cấp hỗ trợ kỹ thuật theo phạm vi phù hợp.</p>",
      "<p>Sự đồng ý nhận SMS, email hoặc thông tin liên hệ của bạn không được bán, cho thuê hoặc chia sẻ cho bên thứ ba để họ tự marketing.</p>",
      "<h2>4. Bảo mật và lưu trữ</h2>",
      "<p>Chúng tôi áp dụng các biện pháp hợp lý để bảo vệ dữ liệu khỏi truy cập trái phép, mất mát hoặc sử dụng sai mục đích. Thông tin chỉ được lưu trong thời gian cần thiết cho mục đích tư vấn, hỗ trợ, kế toán hoặc yêu cầu pháp lý.</p>",
      "<h2>5. Quyền của bạn</h2>",
      "<p>Bạn có thể yêu cầu xem, chỉnh sửa, ngừng nhận liên hệ marketing hoặc xóa thông tin cá nhân trong phạm vi pháp luật cho phép.</p>",
      "<h2>6. Liên hệ</h2>",
      '<p>Nếu có câu hỏi về quyền riêng tư, hãy gửi email đến <a href="mailto:' + contactEmail + '">' + contactEmail + '</a> hoặc gọi <a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>.</p>',
      "</div>"
    ].join("");

    var terms = [
      '<div class="su-legal">',
      "<h1>Điều khoản sử dụng</h1>",
      "<p>Khi truy cập website hoặc gửi thông tin cho Scale Up Solutions LLC, bạn đồng ý với các điều khoản dưới đây. Nội dung được viết theo cách dễ hiểu để bạn nắm rõ quyền và trách nhiệm của mình.</p>",
      "<h2>1. Phạm vi sử dụng website</h2>",
      "<p>Website cung cấp thông tin về dịch vụ marketing, thiết kế website, SEO, nội dung, quảng cáo, mạng xã hội, video và thương hiệu. Bạn không được sử dụng website cho hành vi vi phạm pháp luật, phá hoại hệ thống hoặc xâm phạm quyền của bên khác.</p>",
      "<h2>2. Thông tin bạn cung cấp</h2>",
      "<p>Khi gửi form, bạn cần cung cấp thông tin chính xác để Scale Up có thể liên hệ và tư vấn phù hợp. Bạn chịu trách nhiệm với nội dung mình gửi qua website.</p>",
      "<h2>3. Tư vấn, báo giá và hợp đồng dịch vụ</h2>",
      "<p>Các thông tin trên website chỉ mang tính giới thiệu. Phạm vi công việc, thời gian triển khai, chi phí và cam kết cụ thể sẽ được xác nhận trong báo giá, đề xuất hoặc hợp đồng riêng giữa hai bên.</p>",
      "<h2>4. Sở hữu trí tuệ</h2>",
      "<p>Logo, nội dung, hình ảnh, bố cục và tài liệu trên website thuộc Scale Up hoặc bên cấp quyền tương ứng. Bạn không được sao chép, chỉnh sửa hoặc sử dụng lại cho mục đích thương mại nếu chưa có sự đồng ý bằng văn bản.</p>",
      "<h2>5. Giới hạn trách nhiệm</h2>",
      "<p>Scale Up cố gắng duy trì thông tin chính xác và website hoạt động ổn định, nhưng không bảo đảm website không phát sinh lỗi trong mọi trường hợp hoặc phù hợp với mọi mục đích riêng. Chúng tôi không chịu trách nhiệm cho thiệt hại phát sinh từ việc sử dụng sai thông tin trên website.</p>",
      "<h2>6. Tin nhắn và email</h2>",
      "<p>Nếu bạn để lại số điện thoại hoặc email, Scale Up có thể liên hệ để phản hồi yêu cầu, gửi thông tin tư vấn hoặc cập nhật liên quan. Bạn có thể yêu cầu dừng nhận bất cứ lúc nào.</p>",
      "<h2>7. Thay đổi điều khoản</h2>",
      "<p>Scale Up có thể cập nhật điều khoản khi cần. Phiên bản mới có hiệu lực khi được đăng trên website.</p>",
      "<h2>8. Liên hệ</h2>",
      '<p>Mọi câu hỏi về điều khoản sử dụng có thể gửi đến <a href="mailto:' + contactEmail + '">' + contactEmail + '</a> hoặc gọi <a href="tel:' + contactPhoneHref + '">' + contactPhone + '</a>.</p>',
      "</div>"
    ].join("");

    article.innerHTML = page === "privacy-policy.html" ? privacy : terms;
  }

  function polishText() {
    var replacements = {
      "AGENCY MARKETING KỸ THUẬT SỐ CỦA BẠN": "MARKETING SỐ CHO DOANH NGHIỆP",
      "KHÁM PHÁ NGAY": "NHẬN TƯ VẤN",
      "LATEST BLOG POSTS": "BÀI VIẾT MỚI NHẤT",
      "Read More »": "Xem thêm »",
      "Content Writing (Sản xuất Nội dung)": "SẢN XUẤT NỘI DUNG & COPYWRITING",
      "WEBSITES (TRANG WEB)": "THIẾT KẾ WEBSITE",
      "STRATEGY SEO (CHIẾN LƯỢC SEO)": "SEO GOOGLE",
      "RESEARCH": "NGHIÊN CỨU",
      "SETUP CAMPAIGN": "THIẾT LẬP CHIẾN DỊCH",
      "TESTING & OPTIMIZE": "THỬ NGHIỆM & TỐI ƯU",
      "SCALE UP": "MỞ RỘNG HIỆU QUẢ",
      "When you’re ready to launch, our team will manage everything and make sure your objectives are met.": "Khi kế hoạch sẵn sàng, đội ngũ Scale Up triển khai, theo dõi và tối ưu để mục tiêu không nằm trên giấy.",
      "Why Brand Messaging Breaks — and How Content Workflows Fix It": "Vì sao thông điệp thương hiệu dễ rối và cách xây dựng nội dung nhất quán",
      "How Scale Up Builds for a Future That Won’t Slow Down": "Scale Up chuẩn bị chiến lược marketing cho một thị trường thay đổi liên tục",
      "The Attention Economy: Why Audience First is the Only Way to Win": "Kinh tế chú ý: vì sao phải đặt khách hàng làm trung tâm",
      "You Don’t Have One Brand, You Have Eight Billion": "Thương hiệu của bạn được nhìn nhận khác nhau trong mắt từng khách hàng",
      "The Industry Is Moving Faster Than Agencies Can Adapt Marketing is experiencing the fastest operational shift in its history. AI tools evolve weekly. Entire workflows": "Marketing thay đổi rất nhanh: công cụ AI, hành vi khách hàng và cách vận hành chiến dịch đều cần được cập nhật liên tục.",
      "As marketers chase engagement with clickbait and short-term tactics, it’s easy to believe that the key to success is manipulation. Many agencies have fallen into": "Theo đuổi tương tác bằng chiêu trò ngắn hạn dễ làm thương hiệu mất niềm tin. Chiến lược tốt phải bắt đầu từ nhu cầu thật của khách hàng.",
      "Your brand is not a single, unified entity; it is a complex, ever-evolving idea that lives in the minds of every person who encounters it.": "Thương hiệu không chỉ là logo hay màu sắc. Đó là cách mỗi khách hàng ghi nhớ, cảm nhận và kể lại về doanh nghiệp của bạn."
    };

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
