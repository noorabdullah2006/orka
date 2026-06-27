/* =========================================================
   ORKATOOLS — header.js  (self-contained, file:// safe)
   ---------------------------------------------------------
   USAGE: <body> ke andar SABSE PEHLI line:

     Root level  →  <script src="header.js"></script>
     1 folder in →  <script src="../header.js"></script>
     2 folder in →  <script src="../../header.js"></script>

   Optional active link:
     <body data-mt-page="home">
     Values: "home" | "calculators" | "text" | "image" |
             "generator" | "developer" | "pdf"
========================================================= */
(function () {
  'use strict';

  /* ── 1. Base path detection ── */
  var src  = (document.currentScript || {src:''}).getAttribute('src') || 'header.js';
  var base = src.replace(/[^/]*$/, '');

  /* ── 2. Fix relative href ── */
  function fixHref(h) {
    return base ? h.replace(/href="(?!https?:\/\/|\/\/|#|mailto:|tel:)([^"]+)"/g,
      function(_,p){ return 'href="' + base + p + '"'; }) : h;
  }

  /* ── 3. HTML markup ── */
  var HTML = fixHref(`
<style>
:root{
  --ot-primary:#4f46e5;
  --ot-primary-d:#3730a3;
  --ot-primary-l:#818cf8;
  --ot-accent:#06b6d4;
  --ot-ink:#0f172a;
  --ot-gray:#64748b;
  --ot-border:#e2e8f0;
  --ot-sub:#f1f5ff;
  --ot-hh:68px;
}
*,*::before,*::after{box-sizing:border-box;}

body{
  margin:0!important;
  display:flex!important;
  flex-direction:column!important;
  min-height:100vh!important;
  align-items:stretch!important;
}
body > *:not(.ot-wrap):not(.ot-spacer):not(.ot-overlay):not(.ot-drawer){
  flex-shrink:0;
  margin-left:auto;
  margin-right:auto;
}
html,body{max-width:100%;overflow-x:hidden;}
:target{scroll-margin-top:calc(var(--ot-hh) + 14px);}

/* ── fixed wrapper ── */
.ot-wrap{
  position:fixed!important;top:0!important;left:0!important;
  right:0!important;width:100%!important;z-index:9999!important;
  margin:0!important;padding:0!important;text-align:left!important;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
}
.ot-spacer{height:var(--ot-hh);width:100%;display:block;}

/* ── header bar ── */
.ot-bar{
  width:100%;
  background:rgba(255,255,255,0.97);
  border-bottom:1px solid var(--ot-border);
  backdrop-filter:blur(12px) saturate(180%);
  -webkit-backdrop-filter:blur(12px) saturate(180%);
}
.ot-inner{
  max-width:1400px;margin:0 auto;padding:0 24px;
  height:var(--ot-hh);display:flex;align-items:center;gap:16px;
}

/* ── logo ── */
.ot-logo{
  display:flex;align-items:center;gap:9px;
  text-decoration:none;color:var(--ot-ink);flex-shrink:0;
}
.ot-logo-mark{
  width:36px;height:36px;border-radius:10px;
  background:linear-gradient(135deg,var(--ot-primary),var(--ot-accent));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;flex-shrink:0;
  box-shadow:0 2px 10px rgba(79,70,229,0.35);
}
.ot-logo-text{
  font-size:20px;font-weight:900;letter-spacing:-0.03em;white-space:nowrap;
  color:var(--ot-ink);
}
.ot-logo-text b{color:var(--ot-primary);font-weight:900;}

/* ── desktop nav ── */
.ot-nav{display:flex;align-items:center;gap:2px;flex-shrink:0;}
.ot-nav a,.ot-nbtn{
  position:relative;display:inline-flex;align-items:center;gap:5px;
  padding:7px 13px;font-size:13.5px;font-weight:600;color:var(--ot-gray);
  text-decoration:none;background:none;border:none;cursor:pointer;
  border-radius:8px;transition:color .18s,background .18s;white-space:nowrap;
  font-family:inherit;
}
.ot-nav a:hover,.ot-nbtn:hover,
.ot-nav a[aria-current],.ot-nbtn[aria-expanded="true"]{
  color:var(--ot-primary);background:var(--ot-sub);
}
.ot-nav a[aria-current]::after{
  content:"";position:absolute;
  left:13px;right:13px;bottom:3px;
  height:2px;border-radius:2px;
  background:linear-gradient(90deg,var(--ot-primary),var(--ot-accent));
}
.ot-chevron{width:14px;height:14px;transition:transform .2s;flex-shrink:0;}
.ot-nbtn[aria-expanded="true"] .ot-chevron{transform:rotate(180deg);}

/* ── search ── */
.ot-search{position:relative;flex:1;max-width:340px;}
.ot-sfield{
  display:flex;align-items:center;gap:8px;height:38px;padding:0 14px;
  border-radius:999px;border:1.5px solid var(--ot-border);background:#fafafa;
  transition:border-color .18s,box-shadow .18s;
}
.ot-sfield:focus-within{
  border-color:var(--ot-primary);background:#fff;
  box-shadow:0 0 0 3px rgba(79,70,229,0.12);
}
.ot-sfield svg{width:15px;height:15px;color:#a1a1aa;flex-shrink:0;}
.ot-sfield input{
  flex:1;min-width:0;border:none;outline:none;
  background:transparent;font-size:13.5px;color:var(--ot-ink);font-family:inherit;
}
.ot-sfield input::placeholder{color:#a1a1aa;}
.ot-sclear{
  display:none;border:none;background:#e2e8f0;color:var(--ot-gray);
  width:18px;height:18px;border-radius:50%;font-size:11px;
  align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;
}
.ot-sclear.on{display:inline-flex;}
.ot-sclear:hover{background:var(--ot-primary);color:#fff;}
.ot-sresults{
  display:none;position:absolute;top:calc(100% + 8px);left:0;right:0;
  background:#fff;border:1px solid var(--ot-border);border-radius:14px;
  box-shadow:0 16px 40px rgba(0,0,0,.12);max-height:360px;overflow-y:auto;z-index:200;
}
.ot-sresults.on{display:block;}
.ot-shint,.ot-sempty{padding:16px;text-align:center;color:#a1a1aa;font-size:13px;}
.ot-sitem{
  display:flex;align-items:center;gap:10px;padding:9px 14px;
  text-decoration:none;color:var(--ot-ink);border-bottom:1px solid #f1f5f9;
  transition:background .15s;
}
.ot-sitem:last-child{border-bottom:none;}
.ot-sitem:hover,.ot-sitem.hi{background:var(--ot-sub);color:var(--ot-primary);}
.ot-sitem-ico{font-size:17px;flex-shrink:0;}
.ot-sitem-name{font-size:13px;font-weight:600;display:block;}
.ot-sitem-cat{font-size:11px;color:#a1a1aa;}
.ot-sitem mark{background:none;color:var(--ot-primary);font-weight:700;}

/* ── CTA + burger ── */
.ot-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;margin-left:auto;}
.ot-cta{
  display:inline-flex;align-items:center;height:38px;padding:0 20px;
  border-radius:10px;
  background:linear-gradient(135deg,var(--ot-primary),var(--ot-primary-d));
  color:#fff;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap;
  box-shadow:0 4px 14px rgba(79,70,229,0.35);
  transition:transform .18s,box-shadow .18s;
}
.ot-cta:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(79,70,229,0.45);}

.ot-burger{
  display:none;width:40px;height:40px;align-items:center;
  justify-content:center;border-radius:8px;border:none;
  background:transparent;color:var(--ot-ink);cursor:pointer;flex-shrink:0;
}
.ot-burger:hover{background:var(--ot-sub);color:var(--ot-primary);}
.ot-burger svg{width:22px;height:22px;}
.ot-burger .ico-close{display:none;}
.ot-burger[aria-expanded="true"] .ico-open{display:none;}
.ot-burger[aria-expanded="true"] .ico-close{display:block;}

/* ── mega menu ── */
.ot-mega{
  display:none;position:absolute;left:0;right:0;top:100%;
  background:#fff;border-bottom:1px solid var(--ot-border);
  box-shadow:0 20px 48px rgba(79,70,229,0.10);z-index:100;
  opacity:0;transform:translateY(-6px);
  transition:opacity .22s,transform .22s;
  pointer-events:none;
}
.ot-mega.on{
  display:block;opacity:1;transform:translateY(0);pointer-events:all;
}
.ot-mega-inner{
  max-width:1400px;margin:0 auto;padding:28px 24px 32px;
  display:grid;grid-template-columns:repeat(6,1fr);gap:24px;
}
.ot-mega-col h3{
  font-size:11px;font-weight:800;text-transform:uppercase;
  letter-spacing:.08em;color:var(--ot-primary);
  margin-bottom:10px;padding-bottom:8px;
  border-bottom:2px solid var(--ot-sub);
}
.ot-mega-col a{
  display:flex;align-items:center;gap:7px;padding:6px 8px;
  font-size:13px;font-weight:500;color:var(--ot-gray);
  text-decoration:none;border-radius:7px;
  transition:color .15s,background .15s,transform .15s;
}
.ot-mega-col a:hover{
  color:var(--ot-primary);background:var(--ot-sub);
  transform:translateX(2px);
}

/* ── categories dropdown ── */
.ot-catdrop{
  display:none;position:absolute;top:calc(100% + 8px);
  background:#fff;border:1px solid var(--ot-border);border-radius:14px;
  box-shadow:0 16px 40px rgba(79,70,229,0.12);
  min-width:220px;padding:8px;z-index:150;
  opacity:0;transform:translateY(-6px);
  transition:opacity .2s,transform .2s;
  pointer-events:none;
}
.ot-catdrop.on{
  display:block;opacity:1;transform:translateY(0);pointer-events:all;
}
.ot-catdrop a{
  display:flex;align-items:center;gap:9px;padding:9px 12px;
  font-size:13.5px;font-weight:600;color:var(--ot-ink);
  text-decoration:none;border-radius:9px;
  transition:background .15s,color .15s;
}
.ot-catdrop a:hover{background:var(--ot-sub);color:var(--ot-primary);}
.ot-catdrop-ico{font-size:16px;}

/* ── mobile drawer ── */
.ot-overlay{
  position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:9998;
  opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px);
}
.ot-overlay.on{opacity:1;pointer-events:auto;}
.ot-drawer{
  position:fixed;top:0;right:0;bottom:0;width:min(86%,360px);
  background:#fff;z-index:9999;
  transform:translateX(100%);
  transition:transform .28s cubic-bezier(.32,.72,0,1);
  display:flex;flex-direction:column;
  box-shadow:-8px 0 32px rgba(0,0,0,.15);
}
.ot-drawer.on{transform:translateX(0);}
.ot-drawer-head{
  display:flex;align-items:center;justify-content:space-between;
  height:var(--ot-hh);padding:0 16px;
  border-bottom:1px solid var(--ot-border);flex-shrink:0;
}
.ot-drawer-close{
  width:36px;height:36px;border-radius:8px;border:none;
  background:var(--ot-sub);color:var(--ot-ink);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;
}
.ot-drawer-close:hover{background:var(--ot-primary);color:#fff;}
.ot-drawer-close svg{width:18px;height:18px;}
.ot-drawer-body{flex:1;overflow-y:auto;padding:16px;}

/* mobile search */
.ot-dsearch{
  display:flex;align-items:center;gap:8px;height:42px;
  padding:0 14px;border-radius:999px;
  border:1.5px solid var(--ot-border);background:#fafafa;margin-bottom:14px;
}
.ot-dsearch:focus-within{border-color:var(--ot-primary);background:#fff;}
.ot-dsearch svg{width:17px;height:17px;color:#a1a1aa;flex-shrink:0;}
.ot-dsearch input{
  flex:1;border:none;outline:none;background:transparent;
  font-size:14px;color:var(--ot-ink);font-family:inherit;
}
.ot-dsearch input::placeholder{color:#a1a1aa;}
.ot-dresults{margin-bottom:8px;}

/* mobile links */
.ot-dlink{
  display:flex;align-items:center;padding:12px 14px;
  border-radius:10px;text-decoration:none;
  color:var(--ot-ink);font-size:15px;font-weight:600;
  transition:background .15s,color .15s;
}
.ot-dlink:hover,.ot-dlink[aria-current]{
  background:var(--ot-sub);color:var(--ot-primary);
}
.ot-dsec{
  font-size:11px;font-weight:800;text-transform:uppercase;
  letter-spacing:.07em;color:var(--ot-primary);padding:14px 14px 6px;
}

/* mobile category list */
.ot-dcatlist{
  background:var(--ot-sub);border-radius:12px;
  padding:6px;margin-bottom:12px;display:flex;flex-direction:column;gap:2px;
}
.ot-dcatlink{
  display:flex;align-items:center;gap:10px;padding:10px 12px;
  border-radius:8px;text-decoration:none;
  color:var(--ot-ink);font-size:14px;font-weight:600;
  transition:background .15s,color .15s;
}
.ot-dcatlink:hover{background:#fff;color:var(--ot-primary);}

/* mobile accordion */
.ot-drawer details{border-bottom:1px solid #f1f5f9;}
.ot-drawer details:last-of-type{border-bottom:none;}
.ot-drawer summary{
  display:flex;align-items:center;justify-content:space-between;
  padding:12px 14px;font-size:14.5px;font-weight:600;color:var(--ot-ink);
  cursor:pointer;list-style:none;transition:color .15s;
}
.ot-drawer summary::-webkit-details-marker{display:none;}
.ot-drawer summary svg{width:15px;height:15px;transition:transform .2s;flex-shrink:0;}
.ot-drawer details[open] summary svg{transform:rotate(180deg);}
.ot-drawer details[open] summary{color:var(--ot-primary);}
.ot-dsublist{display:flex;flex-direction:column;gap:1px;padding:2px 0 10px 6px;}
.ot-dsublist a{
  display:flex;align-items:center;gap:8px;padding:8px 12px;
  font-size:13.5px;font-weight:500;color:var(--ot-gray);
  text-decoration:none;border-radius:8px;transition:background .15s,color .15s;
}
.ot-dsublist a:hover{background:var(--ot-sub);color:var(--ot-primary);}

/* mobile CTA */
.ot-dcta{
  display:flex;align-items:center;justify-content:center;
  padding:14px;border-radius:12px;
  background:linear-gradient(135deg,var(--ot-primary),var(--ot-primary-d));
  color:#fff;text-decoration:none;font-weight:700;font-size:15px;
  margin-top:12px;transition:opacity .18s;
  box-shadow:0 4px 14px rgba(79,70,229,0.3);
}
.ot-dcta:hover{opacity:0.9;}

/* ── responsive ── */
@media(max-width:900px){
  .ot-nav,.ot-search,.ot-cta{display:none!important;}
  .ot-burger{display:inline-flex!important;}
}
@media(max-width:420px){
  .ot-inner{padding:0 14px;gap:10px;}
  .ot-logo-text{font-size:18px;}
}
@media(max-width:1100px){
  .ot-mega-inner{grid-template-columns:repeat(3,1fr);}
}
@media(prefers-reduced-motion:reduce){
  .ot-drawer,.ot-overlay,.ot-cta,.ot-mega,.ot-catdrop{transition:none!important;}
}
</style>

<div class="ot-wrap">
  <header class="ot-bar">
    <div class="ot-inner">

      <!-- Logo -->
      <a href="index.html" class="ot-logo" rel="home" aria-label="OrkaTool home">
        <span class="ot-logo-mark">⚡</span>
        <span class="ot-logo-text">ORKA<b>TOOL</b></span>
      </a>

      <!-- Desktop Nav -->
      <nav class="ot-nav" aria-label="Primary">
        <div style="position:relative">
          <a href="index.html" style="display:inline-flex;align-items:center;gap:5px;padding:7px 13px;font-size:13.5px;font-weight:600;color:var(--ot-gray);text-decoration:none;border-radius:8px;transition:color .18s,background .18s;" data-ot-link="home">Home</a>
        </div>
        <div style="position:relative">
          <button class="ot-nbtn" id="ot-all-btn" aria-expanded="false" aria-controls="ot-mega">
            All Tools
            <svg class="ot-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
        <div style="position:relative">
          <button class="ot-nbtn" id="ot-cat-btn" aria-expanded="false" aria-controls="ot-catdrop">
            Categories
            <svg class="ot-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="ot-catdrop" id="ot-catdrop" role="menu">
            <a href="index.html#calculators" data-ot-cat="calculators" role="menuitem"><span class="ot-catdrop-ico">🧮</span>Calculators</a>
            <a href="index.html#text"         data-ot-cat="text"        role="menuitem"><span class="ot-catdrop-ico">📝</span>Text Tools</a>
            <a href="index.html#image"        data-ot-cat="image"       role="menuitem"><span class="ot-catdrop-ico">🖼️</span>Image Tools</a>
            <a href="index.html#generator"    data-ot-cat="generator"   role="menuitem"><span class="ot-catdrop-ico">✨</span>Generators</a>
            <a href="index.html#developer"    data-ot-cat="developer"   role="menuitem"><span class="ot-catdrop-ico">💻</span>Developer Tools</a>
            <a href="index.html#pdf"          data-ot-cat="pdf"         role="menuitem"><span class="ot-catdrop-ico">📄</span>PDF Tools</a>
          </div>
        </div>
      </nav>

      <!-- Search -->
      <div class="ot-search" role="search">
        <div class="ot-sfield">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="ot-sinput" placeholder="Search tools…" autocomplete="off" aria-label="Search tools">
          <button class="ot-sclear" id="ot-sclear" aria-label="Clear search" type="button">✕</button>
        </div>
        <div class="ot-sresults" id="ot-sresults" role="listbox">
          <p class="ot-shint">Try "BMI", "QR code", "JSON"…</p>
        </div>
      </div>

      <!-- Actions -->
      <div class="ot-actions">
        <a href="index.html#tools" class="ot-cta">🚀 Get Started</a>
        <button class="ot-burger" id="ot-burger" aria-expanded="false" aria-controls="ot-drawer" aria-label="Open menu" type="button">
          <svg class="ico-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          <svg class="ico-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mega Menu -->
    <div class="ot-mega" id="ot-mega">
      <div class="ot-mega-inner">
        <div class="ot-mega-col"><h3>🧮 Calculators</h3>
          <a href="calculators/age-calculator.html">🧮 Age Calculator</a>
          <a href="calculators/gpa-calculator.html">📊 GPA Calculator</a>
          <a href="calculators/cgpa-calculator.html">📈 CGPA Calculator</a>
          <a href="calculators/percentage-calculator.html">📐 Percentage Calculator</a>
          <a href="calculators/discount-calculator.html">💸 Discount Calculator</a>
          <a href="calculators/bmi-calculator.html">⚖️ BMI Calculator</a>
           <a href="calculators/chronological-age-calculator.html">🔥 Chronological Calculator</a>
        </div>
        <div class="ot-mega-col"><h3>📝 Text Tools</h3>
          <a href="text/word-counter.html">📝 Word Counter</a>
          <a href="text/character-counter.html">🔤 Character Counter</a>
          <a href="text/case-converter.html">🔠 Case Converter</a>
          <a href="text/remove-duplicate-lines.html">♻️ Remove Duplicate Lines</a>
          <a href="text/text-sorter.html">🔢 Text Sorter</a>
          <a href="text/line-counter.html">📄 Line Counter</a>
        </div>
        <div class="ot-mega-col"><h3>🖼️ Image Tools</h3>
          <a href="image/image-compressor.html">🖼️ Image Compressor</a>
          <a href="image/image-converter.html">🔄 Image Converter</a>
          <a href="image/png-to-jpg-converter.html">📷 PNG to JPG</a>
          <a href="image/image-resizer.html">📏 Image Resizer</a>
          <a href="image/image-to-pdf-converter.html">📄 Image to PDF</a>
          <a href="image/image-crop-tool.html">✂️ Image Crop Tool</a>
        </div>
        <div class="ot-mega-col"><h3>✨ Generators</h3>
          <a href="generator/password-generator.html">🔑 Password Generator</a>
          <a href="generator/username-generator.html">👤 Username Generator</a>
          <a href="generator/qr-code-generator.html">🔲 QR Code Generator</a>
          <a href="generator/instagram-bio-generator.html">📱 Instagram Bio</a>
          <a href="generator/youtube-title-generator.html">🎬 YouTube Title</a>
          <a href="generator/hashtag-generator.html">🏷️ Hashtag Generator</a>
        </div>
        <div class="ot-mega-col"><h3>💻 Developer Tools</h3>
          <a href="developer/base64-encoder-decoder.html">🔐 Base64 Encoder</a>
          <a href="developer/url-encoder-decoder.html">🌐 URL Encoder</a>
          <a href="developer/json-formatter.html">📑 JSON Formatter</a>
          <a href="developer/html-minifier.html">💻 HTML Minifier</a>
          <a href="developer/css-minifier.html">🎨 CSS Minifier</a>
          <a href="developer/robots-txt-generator.html">🤖 Robots.txt Gen</a>
        </div>
        <div class="ot-mega-col"><h3>📄 PDF Tools</h3>
          <a href="pdf/pdf-to-word.html">📃 PDF to Word</a>
          <a href="pdf/word-to-pdf.html">📝 Word to PDF</a>
          <a href="pdf/merge-pdf.html">🔗 PDF Merger</a>
          <a href="pdf/split-pdf.html">✂️ PDF Splitter</a>
          <a href="pdf/compress-pdf.html">🗜️ PDF Compressor</a>
          <a href="pdf/pdf-to-jpg.html">🖼️ PDF to JPG</a>
        </div>
      </div>
    </div>
  </header>
</div>

<div class="ot-spacer" aria-hidden="true"></div>

<!-- Mobile overlay + drawer -->
<div class="ot-overlay" id="ot-overlay"></div>
<aside class="ot-drawer" id="ot-drawer" aria-label="Mobile navigation">
  <div class="ot-drawer-head">
    <a href="index.html" class="ot-logo" style="text-decoration:none;">
      <span class="ot-logo-mark">⚡</span>
      <span class="ot-logo-text">ORKA<b>TOOLS</b></span>
    </a>
    <button class="ot-drawer-close" id="ot-drawer-close" aria-label="Close menu" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>
  </div>
  <div class="ot-drawer-body">
    <!-- Mobile Search -->
    <div class="ot-dsearch">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <input type="text" id="ot-dsinput" placeholder="Search tools…" autocomplete="off" aria-label="Search">
    </div>
    <div class="ot-dresults" id="ot-dresults"></div>

    <a href="index.html" class="ot-dlink" data-ot-link="home">🏠 Home</a>

    <p class="ot-dsec">Categories</p>
    <div class="ot-dcatlist">
      <a href="index.html#calculators" class="ot-dcatlink" data-ot-cat="calculators">🧮 Calculators</a>
      <a href="index.html#text"        class="ot-dcatlink" data-ot-cat="text">📝 Text Tools</a>
      <a href="index.html#image"       class="ot-dcatlink" data-ot-cat="image">🖼️ Image Tools</a>
      <a href="index.html#generator"   class="ot-dcatlink" data-ot-cat="generator">✨ Generators</a>
      <a href="index.html#developer"   class="ot-dcatlink" data-ot-cat="developer">💻 Developer Tools</a>
      <a href="index.html#pdf"         class="ot-dcatlink" data-ot-cat="pdf">📄 PDF Tools</a>
    </div>

    <p class="ot-dsec">All Tools</p>
    <details><summary>🧮 Calculators<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="calculators/age-calculator.html">🧮 Age Calculator</a>
        <a href="calculators/gpa-calculator.html">📊 GPA Calculator</a>
        <a href="calculators/cgpa-calculator.html">📈 CGPA Calculator</a>
        <a href="calculators/percentage-calculator.html">📐 Percentage Calculator</a>
        <a href="calculators/discount-calculator.html">💸 Discount Calculator</a>
        <a href="calculators/bmi-calculator.html">⚖️ BMI Calculator</a>
        <a href="calculators/chronological-calculator.html">🔥 Chronological Calculator</a>
      </div></details>
    <details><summary>📝 Text Tools<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="text/word-counter.html">📝 Word Counter</a>
        <a href="text/character-counter.html">🔤 Character Counter</a>
        <a href="text/case-converter.html">🔠 Case Converter</a>
        <a href="text/remove-duplicate-lines.html">♻️ Remove Duplicates</a>
        <a href="text/text-sorter.html">🔢 Text Sorter</a>
        <a href="text/line-counter.html">📄 Line Counter</a>
      </div></details>
    <details><summary>🖼️ Image Tools<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="image/image-compressor.html">🖼️ Image Compressor</a>
        <a href="image/image-converter.html">🔄 Image Converter</a>
        <a href="image/png-to-jpg-converter.html">📷 PNG to JPG</a>
        <a href="image/image-resizer.html">📏 Image Resizer</a>
        <a href="image/image-to-pdf-converter.html">📄 Image to PDF</a>
        <a href="image/image-crop-tool.html">✂️ Image Crop Tool</a>
      </div></details>
    <details><summary>✨ Generators<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="generator/password-generator.html">🔑 Password Generator</a>
        <a href="generator/username-generator.html">👤 Username Generator</a>
        <a href="generator/qr-code-generator.html">🔲 QR Code Generator</a>
        <a href="generator/instagram-bio-generator.html">📱 Instagram Bio</a>
        <a href="generator/youtube-title-generator.html">🎬 YouTube Title</a>
        <a href="generator/hashtag-generator.html">🏷️ Hashtag Generator</a>
      </div></details>
    <details><summary>💻 Developer Tools<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="developer/base64-encoder-decoder.html">🔐 Base64 Encoder</a>
        <a href="developer/url-encoder-decoder.html">🌐 URL Encoder</a>
        <a href="developer/json-formatter.html">📑 JSON Formatter</a>
        <a href="developer/html-minifier.html">💻 HTML Minifier</a>
        <a href="developer/css-minifier.html">🎨 CSS Minifier</a>
        <a href="developer/robots-txt-generator.html">🤖 Robots.txt Gen</a>
      </div></details>
    <details><summary>📄 PDF Tools<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
      <div class="ot-dsublist">
        <a href="pdf/pdf-to-word.html">📃 PDF to Word</a>
        <a href="pdf/word-to-pdf.html">📝 Word to PDF</a>
        <a href="pdf/merge-pdf.html">🔗 PDF Merger</a>
        <a href="pdf/split-pdf.html">✂️ PDF Splitter</a>
        <a href="pdf/compress-pdf.html">🗜️ PDF Compressor</a>
        <a href="pdf/pdf-to-jpg.html">🖼️ PDF to JPG</a>
      </div></details>

    <a href="index.html#tools" class="ot-dcta">🚀 Get Started</a>
  </div>
</aside>
`);

  /* ── 4. Inject at top of <body> ── */
  var tmp = document.createElement('div');
  tmp.innerHTML = HTML;
  while (tmp.firstChild) document.body.insertBefore(tmp.firstChild, document.body.firstChild);

  /* ── 5. Active nav link ── */
  var pg = document.body.getAttribute('data-mt-page') || document.body.getAttribute('data-ot-page');
  if (pg) document.querySelectorAll('[data-ot-link="'+pg+'"]')
            .forEach(function(el){ el.setAttribute('aria-current','page'); });

  /* ── 6. Tools index ── */
  var RAW_TOOLS = [
    {n:"Age Calculator",         u:"calculators/age-calculator.html",        i:"🧮", c:"Calculators"},
    {n:"GPA Calculator",         u:"calculators/gpa-calculator.html",        i:"📊", c:"Calculators"},
    {n:"CGPA Calculator",        u:"calculators/cgpa-calculator.html",       i:"📈", c:"Calculators"},
    {n:"Percentage Calculator",  u:"calculators/percentage-calculator.html", i:"📐", c:"Calculators"},

     {n:"Chronological Calculator",         u:"calculators/chronological-age-calculator.html",        i:"🧮", c:"Calculators"},
    {n:"Discount Calculator",    u:"calculators/discount-calculator.html",   i:"💸", c:"Calculators"},
    {n:"BMI Calculator",         u:"calculators/bmi-calculator.html",        i:"⚖️", c:"Calculators"},
    {n:"Word Counter",           u:"text/word-counter.html",                 i:"📝", c:"Text Tools"},
    {n:"Character Counter",      u:"text/character-counter.html",            i:"🔤", c:"Text Tools"},
    {n:"Case Converter",         u:"text/case-converter.html",               i:"🔠", c:"Text Tools"},
    {n:"Remove Duplicate Lines", u:"text/remove-duplicate-lines.html",       i:"♻️", c:"Text Tools"},
    {n:"Text Sorter",            u:"text/text-sorter.html",                  i:"🔢", c:"Text Tools"},
    {n:"Line Counter",           u:"text/line-counter.html",                 i:"📄", c:"Text Tools"},
    {n:"Image Compressor",       u:"image/image-compressor.html",            i:"🖼️", c:"Image Tools"},
    {n:"Image Converter",        u:"image/image-converter.html",             i:"🔄", c:"Image Tools"},
    {n:"PNG to JPG Converter",   u:"image/png-to-jpg-converter.html",        i:"📷", c:"Image Tools"},
    {n:"Image Resizer",          u:"image/image-resizer.html",               i:"📏", c:"Image Tools"},
    {n:"Image to PDF",           u:"image/image-to-pdf-converter.html",      i:"📄", c:"Image Tools"},
    {n:"Image Crop Tool",        u:"image/image-crop-tool.html",             i:"✂️", c:"Image Tools"},
    {n:"Password Generator",     u:"generator/password-generator.html",      i:"🔑", c:"Generators"},
    {n:"Username Generator",     u:"generator/username-generator.html",      i:"👤", c:"Generators"},
    {n:"QR Code Generator",      u:"generator/qr-code-generator.html",       i:"🔲", c:"Generators"},
    {n:"Instagram Bio Generator",u:"generator/instagram-bio-generator.html", i:"📱", c:"Generators"},
    {n:"YouTube Title Generator",u:"generator/youtube-title-generator.html", i:"🎬", c:"Generators"},
    {n:"Hashtag Generator",      u:"generator/hashtag-generator.html",       i:"🏷️", c:"Generators"},
    {n:"Base64 Encoder/Decoder", u:"developer/base64-encoder-decoder.html",  i:"🔐", c:"Developer Tools"},
    {n:"URL Encoder/Decoder",    u:"developer/url-encoder-decoder.html",     i:"🌐", c:"Developer Tools"},
    {n:"JSON Formatter",         u:"developer/json-formatter.html",          i:"📑", c:"Developer Tools"},
    {n:"HTML Minifier",          u:"developer/html-minifier.html",           i:"💻", c:"Developer Tools"},
    {n:"CSS Minifier",           u:"developer/css-minifier.html",            i:"🎨", c:"Developer Tools"},
    {n:"Robots.txt Generator",   u:"developer/robots-txt-generator.html",    i:"🤖", c:"Developer Tools"},
    {n:"PDF to Word",            u:"pdf/pdf-to-word.html",                   i:"📃", c:"PDF Tools"},
    {n:"Word to PDF",            u:"pdf/word-to-pdf.html",                   i:"📝", c:"PDF Tools"},
    {n:"PDF Merger",             u:"pdf/merge-pdf.html",                     i:"🔗", c:"PDF Tools"},
    {n:"PDF Splitter",           u:"pdf/split-pdf.html",                     i:"✂️", c:"PDF Tools"},
    {n:"PDF Compressor",         u:"pdf/compress-pdf.html",                  i:"🗜️", c:"PDF Tools"},
    {n:"PDF to JPG",             u:"pdf/pdf-to-jpg.html",                    i:"🖼️", c:"PDF Tools"}
  ];
  var TOOLS = RAW_TOOLS.map(function(t){
    return {n:t.n, u:base+t.u, i:t.i, c:t.c};
  });

  /* ── helpers ── */
  function esc(s){ var d=document.createElement('div');d.textContent=s;return d.innerHTML; }
  function rxEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }
  function hi(txt,q){
    if(!q) return esc(txt);
    return esc(txt).replace(new RegExp('('+rxEsc(q)+')','ig'),'<mark>$1</mark>');
  }
  function resultsHtml(matches,q){
    if(!matches.length) return '<p class="ot-sempty">No results for "'+esc(q)+'"</p>';
    return matches.map(function(t){
      return '<a href="'+t.u+'" class="ot-sitem" role="option">'+
             '<span class="ot-sitem-ico">'+t.i+'</span>'+
             '<span><span class="ot-sitem-name">'+hi(t.n,q)+'</span>'+
             '<span class="ot-sitem-cat">'+t.c+'</span></span></a>';
    }).join('');
  }
  function filterTools(q){
    var lo=q.trim().toLowerCase();
    if(!lo) return null;
    return TOOLS.filter(function(t){
      return t.n.toLowerCase().indexOf(lo)!==-1 || t.c.toLowerCase().indexOf(lo)!==-1;
    });
  }

  /* ── desktop search ── */
  var si  = document.getElementById('ot-sinput');
  var sr  = document.getElementById('ot-sresults');
  var scl = document.getElementById('ot-sclear');
  var ai  = -1;

  function renderSearch(q){
    ai=-1;
    var m=filterTools(q);
    if(!m){
      sr.innerHTML='<p class="ot-shint">Try "BMI", "QR code", "JSON"…</p>';
      sr.classList.remove('on'); scl.classList.remove('on'); return;
    }
    scl.classList.add('on');
    sr.innerHTML=resultsHtml(m,q);
    sr.classList.add('on');
  }
  function setActive(items){
    items.forEach(function(el,i){ el.classList.toggle('hi',i===ai); });
    if(items[ai]) items[ai].scrollIntoView({block:'nearest'});
  }
  if(si){
    si.addEventListener('input', function(){ renderSearch(si.value); });
    si.addEventListener('focus', function(){ if(si.value.trim()) sr.classList.add('on'); });
    si.addEventListener('keydown', function(e){
      var its=[].slice.call(sr.querySelectorAll('.ot-sitem'));
      if(!its.length||!sr.classList.contains('on')) return;
      if(e.key==='ArrowDown'){ e.preventDefault(); ai=(ai+1)%its.length; setActive(its); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); ai=(ai-1+its.length)%its.length; setActive(its); }
      else if(e.key==='Enter'){ e.preventDefault(); var t=ai>=0?its[ai]:its[0]; if(t) window.location.href=t.href; }
      else if(e.key==='Escape'){ sr.classList.remove('on'); si.blur(); }
    });
    scl.addEventListener('click', function(){ si.value=''; renderSearch(''); si.focus(); });
    document.addEventListener('click', function(e){ if(!e.target.closest('.ot-search')) sr.classList.remove('on'); });
  }

  /* ── mobile search ── */
  var dsi = document.getElementById('ot-dsinput');
  var dsr = document.getElementById('ot-dresults');
  if(dsi) dsi.addEventListener('input', function(){
    var m=filterTools(dsi.value);
    dsr.innerHTML = m ? resultsHtml(m,dsi.value) : '';
  });

  /* ── mega menu (toggle fix) ── */
  var allBtn  = document.getElementById('ot-all-btn');
  var mega    = document.getElementById('ot-mega');
  var catBtn  = document.getElementById('ot-cat-btn');
  var catDrop = document.getElementById('ot-catdrop');

  function closeMega(){ mega.classList.remove('on'); allBtn.setAttribute('aria-expanded','false'); }
  function closeCat(){  catDrop.classList.remove('on'); catBtn.setAttribute('aria-expanded','false'); }

  allBtn.addEventListener('click', function(e){
    e.stopPropagation();
    var isOpen = mega.classList.contains('on');
    closeCat();
    if(isOpen){ closeMega(); } else { mega.classList.add('on'); allBtn.setAttribute('aria-expanded','true'); }
  });
  catBtn.addEventListener('click', function(e){
    e.stopPropagation();
    var isOpen = catDrop.classList.contains('on');
    closeMega();
    if(isOpen){ closeCat(); } else { catDrop.classList.add('on'); catBtn.setAttribute('aria-expanded','true'); }
  });
  mega.addEventListener('click',    function(e){ e.stopPropagation(); });
  catDrop.addEventListener('click', function(e){ e.stopPropagation(); });
  document.addEventListener('click', function(){ closeMega(); closeCat(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeMega(); closeCat(); } });

  /* ── mobile drawer ── */
  var burger  = document.getElementById('ot-burger');
  var drawer  = document.getElementById('ot-drawer');
  var overlay = document.getElementById('ot-overlay');
  var dclose  = document.getElementById('ot-drawer-close');

  function openDrawer(){
    drawer.classList.add('on'); overlay.classList.add('on');
    burger.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden'; dclose.focus();
  }
  function closeDrawer(){
    drawer.classList.remove('on'); overlay.classList.remove('on');
    burger.setAttribute('aria-expanded','false');
    document.body.style.overflow=''; burger.focus();
  }
  burger.addEventListener('click', function(){ drawer.classList.contains('on')?closeDrawer():openDrawer(); });
  dclose.addEventListener('click',  closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'&&drawer.classList.contains('on')) closeDrawer(); });

  /* ── CATEGORY ANCHOR SCROLL FIX ──
     Categories click pe index.html#calculators par jata hai.
     Fixed header ki wajah se section header ke peeche chhupta tha.
     Ye fix: same-page par smooth scroll, cross-page par load ke baad offset.
  ── */
  function otHeaderOffset(){
    var bar = document.querySelector('.ot-bar');
    return (bar ? bar.offsetHeight : 68) + 14;
  }
  function otScrollToId(id){
    var el = document.getElementById(id);
    if(!el) return false;
    var top = el.getBoundingClientRect().top + window.pageYOffset - otHeaderOffset();
    window.scrollTo({ top: Math.max(top,0), behavior:'smooth' });
    return true;
  }
  window.addEventListener('load', function(){
    if(!window.location.hash) return;
    var id = window.location.hash.slice(1);
    setTimeout(function(){ otScrollToId(id); }, 60);
  });
  window.addEventListener('hashchange', function(){
    otScrollToId(window.location.hash.slice(1));
  });

  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href*="#"]');
    if(!a) return;
    var url;
    try{ url = new URL(a.getAttribute('href'), window.location.href); }
    catch(err){ return; }
    if(!url.hash || url.pathname !== window.location.pathname) return;
    var id = url.hash.slice(1);
    if(!document.getElementById(id)) return;
    e.preventDefault();
    if(history.pushState) history.pushState(null,'',url.hash);
    else window.location.hash = url.hash;
    otScrollToId(id);
    closeMega(); closeCat();
    if(drawer.classList.contains('on')) closeDrawer();
  }, true);

})();