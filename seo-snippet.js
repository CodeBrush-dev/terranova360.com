// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.terranova360.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.terranova360.com/","title_tag":"Multicultural Marketing Canada | TerraNova360","meta_description":"Inclusive multicultural marketing, cultural competency training and strategic corporate alignment for Toronto businesses. TerraNova360 delivers consumer research, brand health and community engagement."},{"page_url":"https://www.terranova360.com/services","title_tag":"Marketing Strategy Toronto | TerraNova360","meta_description":"End-to-end services: consumer research, media mix playbook, creative and strategic corporate alignment. We design multicultural, data-driven marketing strategies for Canadian brands."},{"page_url":"https://www.terranova360.com/consumer-research","title_tag":"Consumer Research Toronto | TerraNova360","meta_description":"Human-centered consumer insights, brand health studies, and multicultural research. Reach diverse audiences across Toronto and Canada with inclusive market intelligence."},{"page_url":"https://www.terranova360.com/marketing-strategy","title_tag":"Marketing Strategy Toronto | TerraNova360","meta_description":"Turn insights into multicultural marketing strategies, audience segmentation, and inclusive messaging that drive growth across Toronto and Canada."},{"page_url":"https://www.terranova360.com/media-mix-playbook","title_tag":"Media Mix Playbook | TerraNova360","meta_description":"Integrated multicultural media planning blending mainstream and ethnic channels. Optimize media mix, programmatic and influencer strategies for Canadian audiences."},{"page_url":"https://www.terranova360.com/creative-branding","title_tag":"Diversity and Inclusion Strategy | TerraNova360","meta_description":"Inclusive creative and branding services that reflect diverse lived experience. We test for cultural resonance, optimize assets, and support equitable brand performance."},{"page_url":"https://www.terranova360.com/consumer-activation","title_tag":"Community Engagement Programs | TerraNova360","meta_description":"Influencer campaigns, community events and in-store activations that build trust and drive conversion across diverse Canadian communities."},{"page_url":"https://www.terranova360.com/strategic-corporate-alignment","title_tag":"Strategic Corporate Alignment | TerraNova360","meta_description":"Align systems, leadership and culture with market realities. We embed equity via M.E.I.360™, stakeholder consultations and strategic roadmaps for inclusive growth."},{"page_url":"https://www.terranova360.com/case-studies-1","title_tag":"Brand Health Studies | TerraNova360","meta_description":"Case studies showing multicultural marketing wins, consumer insights and strategic alignment that boosted brand awareness, engagement and conversions across diverse markets."}],"keywords":["consumer research toronto","marketing strategy toronto","multicultural marketing canada","cultural competency training","strategic corporate alignment","brand health studies","consumer insights toronto","media mix playbook","diversity and inclusion strategy","community engagement programs"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "TerraNova360",
  "url": "https://www.terranova360.com/",
  "logo": "https://static.wixstatic.com/media/6670b4_56b04638d3864c568bafd0f2c9658f87%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/6670b4_56b04638d3864c568bafd0f2c9658f87%7Emv2.png",
  "description": "TerraNova360 is a strategic consulting firm focused on inclusive and multicultural marketing strategy, combining cultural insights with business acumen to help organizations drive growth and resilience.",
  "telephone": "+14167071069",
  "email": "john@terranova360.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Toronto",
    "addressRegion": "Ontario",
    "addressCountry": "CA"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "https://schema.org/Saturday",
        "https://schema.org/Sunday"
      ],
      "opens": "00:00",
      "closes": "00:00",
      "specialOpeningHoursSpecification": []
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+14167071069",
      "contactType": "customer service",
      "email": "john@terranova360.com",
      "areaServed": [
        "Canada",
        "United States",
        "Australia",
        "Europe"
      ]
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "John Stevenson",
    "jobTitle": "Founder",
    "description": "Senior leader specializing in data-driven, consumer-focused multicultural marketing and strategic consulting with global experience across diverse industries."
  },
  "service": [
    {
      "@type": "Service",
      "name": "Consumer Research",
      "description": "Qualitative and quantitative research services including focus groups, digital ethnography, market sizing, trackers, and cultural intelligence.",
      "url": "https://www.terranova360.com/consumer-research"
    },
    {
      "@type": "Service",
      "name": "Marketing Strategy",
      "description": "Culturally grounded marketing strategy, audience segmentation, messaging frameworks, and go-to-market playbooks.",
      "url": "https://www.terranova360.com/marketing-strategy"
    },
    {
      "@type": "Service",
      "name": "Media Mix Playbook",
      "description": "Integrated multicultural media planning and optimization across digital, programmatic, social, OOH, and community channels.",
      "url": "https://www.terranova360.com/media-mix-playbook"
    },
    {
      "@type": "Service",
      "name": "Creative Services",
      "description": "Inclusive creative strategy, branding, copywriting, art direction, in-language adaptation, and production.",
      "url": "https://www.terranova360.com/creative-branding"
    },
    {
      "@type": "Service",
      "name": "Consumer Activation",
      "description": "Influencer campaigns, community events, in-store activations, sampling, and on-the-ground field teams.",
      "url": "https://www.terranova360.com/consumer-activation"
    },
    {
      "@type": "Service",
      "name": "Strategic Corporate Alignment",
      "description": "Organizational alignment, M.E.I. 360™ assessments, stakeholder engagement, and inclusive strategy roadmaps.",
      "url": "https://www.terranova360.com/strategic-corporate-alignment"
    }
  ],
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.terranova360.com/"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
