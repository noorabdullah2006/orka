/* =========================================================
   ORKATOOLS — footer.js  (self-contained, file:// safe)
   ---------------------------------------------------------
   USAGE: </body> se THEEK PEHLE ye ek line daal dein:

     Root level  →  <script src="footer.js"></script>
     1 folder in →  <script src="../footer.js"></script>
     2 folder in →  <script src="../../footer.js"></script>

   Footer khud-ba-khud page ke bilkul end mein (body ke
   last child ki tarah) insert ho jayega.

   NOTE: Category links (#calculators, #text, etc.) yahan
   index.html ke us section ke id se link hote hain.
   Smooth-scroll + fixed-header-offset logic header.js mein
   hai (taake yahan duplicate na ho) — is liye header.js
   HAR page par (footer.js ke sath) load hona zaroori hai.
========================================================= */
(function () {
  'use strict';

  var src  = (document.currentScript || {src:''}).getAttribute('src') || 'footer.js';
  var base = src.replace(/[^/]*$/, '');

  function fixHref(h){
    return base ? h.replace(/href="(?!https?:\/\/|\/\/|#|mailto:|tel:)([^"]+)"/g,
      function(_,p){ return 'href="'+base+p+'"'; }) : h;
  }

  var year = new Date().getFullYear();

  var HTML = fixHref(`
<style>
/* footer uses same CSS vars as header (already declared there).
   If footer.js is used WITHOUT header.js, these fallbacks apply. */
:root{
  --mt-red:    #dc2626;
  --mt-red-d:  #b91c1c;
  --mt-border: #e4e4e7;
}

/* ── MAIN CONTENT FLEX GROW FIX ───────────────────────────
   Header.js ne body ko flex-column bana diya hai.
   Ab header upar fixed hai, footer neeche.
   Is ke beech jo bhi content hai (main, div, section, etc.)
   usse flex:1 dete hain taake wo available poora space le le
   — is se footer hamesha page ke bilkul bottom par rahega
   chahe content chota ho. 

   Ye selector body ke direct children ko target karta hai
   jo na header hain, na spacer, na footer, na drawer.
────────────────────────────────────────────────────────── */
body > *:not(.mth-wrap):not(.mth-spacer):not(.mtf-root):not(.mth-overlay):not(.mth-drawer) {
  flex: 1 0 auto;
}

.mtf-root,.mtf-root *{
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  box-sizing:border-box;
}

/* ── footer shell ── */
.mtf-root{
  width:100vw!important;
  max-width:100vw!important;
  /* body pe padding ho to footer usse bahar nikal jaata hai */
  margin-left:calc(-1 * var(--body-px, 0px))!important;
  margin-right:calc(-1 * var(--body-px, 0px))!important;
  background:#18181b;
  color:#a1a1aa;
  margin-top:auto;
  flex-shrink:0;
  position:relative;
  left:50%;
  right:50%;
  margin-left:-50vw!important;
  margin-right:-50vw!important;
}

/* top strip */
.mtf-top{
  max-width:1280px;
  margin:0 auto;
  padding:52px 24px 40px;
  display:grid;
  grid-template-columns:1.6fr repeat(3,1fr);
  gap:40px;
}

/* brand col */
.mtf-brand{}
.mtf-brand-logo{
  display:inline-flex;align-items:center;gap:9px;
  text-decoration:none;color:#fff;margin-bottom:14px;
}
.mtf-brand-mark{
  width:36px;height:36px;border-radius:10px;
  background:linear-gradient(135deg,var(--mt-red),var(--mt-red-d));
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 2px 8px rgba(220,38,38,.35);flex-shrink:0;
}
.mtf-brand-mark svg{width:20px;height:20px;}
.mtf-brand-name{font-size:20px;font-weight:800;letter-spacing:-.03em;}
.mtf-brand-name b{color:var(--mt-red);}
.mtf-desc{font-size:13.5px;line-height:1.7;color:#71717a;max-width:270px;margin-bottom:20px;}

/* social icons */
.mtf-social{display:flex;gap:10px;}
.mtf-social a{
  width:36px;height:36px;border-radius:9px;
  background:#27272a;border:1px solid #3f3f46;
  display:flex;align-items:center;justify-content:center;
  color:#a1a1aa;text-decoration:none;
  transition:background .18s,color .18s,border-color .18s;
}
.mtf-social a:hover{background:var(--mt-red);color:#fff;border-color:var(--mt-red);}
.mtf-social svg{width:17px;height:17px;}

/* link columns */
.mtf-col h4{
  font-size:12px;font-weight:800;text-transform:uppercase;
  letter-spacing:.07em;color:#e4e4e7;margin-bottom:14px;
}
.mtf-col ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;}
.mtf-col ul li a{
  font-size:13.5px;font-weight:500;color:#71717a;
  text-decoration:none;
  transition:color .18s;
}
.mtf-col ul li a:hover{color:#fff;}

/* divider */
.mtf-divider{
  border:none;border-top:1px solid #27272a;
  margin:0;
}

/* bottom bar */
.mtf-bottom{
  max-width:1280px;margin:0 auto;
  padding:20px 24px;
  display:flex;align-items:center;justify-content:space-between;
  gap:16px;flex-wrap:wrap;
}
.mtf-copy{font-size:13px;color:#52525b;}
.mtf-copy a{color:#71717a;text-decoration:none;transition:color .18s;}
.mtf-copy a:hover{color:#fff;}
.mtf-badges{display:flex;align-items:center;gap:10px;}
.mtf-badge{
  font-size:11.5px;font-weight:700;padding:4px 10px;
  border-radius:999px;color:#a1a1aa;
  background:#27272a;border:1px solid #3f3f46;
  white-space:nowrap;
}

/* ── responsive ── */
@media(max-width:860px){
  .mtf-top{grid-template-columns:1fr 1fr;gap:32px;}
  .mtf-brand{grid-column:1/-1;}
  .mtf-desc{max-width:100%;}
}
@media(max-width:500px){
  .mtf-top{grid-template-columns:1fr;padding:36px 16px 28px;}
  .mtf-bottom{flex-direction:column;align-items:flex-start;padding:16px;}
}
</style>

<footer class="mtf-root" role="contentinfo">

  <!-- Top grid -->
  <div class="mtf-top" role="navigation" aria-label="Footer">

    <!-- Brand column -->
    <div class="mtf-brand">
      <a href="index.html" class="mtf-brand-logo" rel="home" aria-label="ORKATOOLS home" title="ORKATOOLS — Free Online Tools">
        <span class="mtf-brand-mark">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <text x="12" y="16.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="14.5" letter-spacing="-0.5" fill="#ffffff">OR</text>
          </svg>
        </span>
        <span class="mtf-brand-name">ORKA<b>TOOLS</b></span>
      </a>
      <p class="mtf-desc">Free, fast, and easy-to-use online tools — calculators, text tools, image utilities, generators, developer tools, and PDF tools. No signup required.</p>
      <div class="mtf-social">
        <!-- Twitter / X -->
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="ORKATOOLS on Twitter / X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <!-- Facebook -->
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="ORKATOOLS on Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073c0 6.027 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z"/></svg></a>
        <!-- GitHub -->
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="ORKATOOLS on GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>
        <!-- Instagram -->
        <a href="#" target="_blank" rel="noopener noreferrer" aria-label="ORKATOOLS on Instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
      </div>
    </div>

    <!-- Tools column -->
    <div class="mtf-col">
      <h4>Tools</h4>
      <ul>
        <li><a href="calculators/bmi-calculator.html" title="BMI Calculator — check your Body Mass Index">⚖️ BMI Calculator</a></li>
        <li><a href="calculators/age-calculator.html" title="Age Calculator — find your exact age">🧮 Age Calculator</a></li>
        <li><a href="generator/qr-code-generator.html" title="QR Code Generator — create free QR codes">🔲 QR Code Generator</a></li>
        <li><a href="generator/password-generator.html" title="Password Generator — generate strong passwords">🔑 Password Generator</a></li>
        <li><a href="developer/json-formatter.html" title="JSON Formatter — format & validate JSON">📑 JSON Formatter</a></li>
        <li><a href="text/word-counter.html" title="Word Counter — count words & characters">📝 Word Counter</a></li>
        <li><a href="image/image-compressor.html" title="Image Compressor — reduce image size online">🖼️ Image Compressor</a></li>
        <li><a href="pdf/merge-pdf.html" title="PDF Merger — combine PDF files free">📑 PDF Merger</a></li>
      </ul>
    </div>

    <!-- Categories column -->
    <div class="mtf-col">
      <h4>Categories</h4>
      <ul>
        <li><a href="index.html#calculators" data-mt-cat="calculators" title="Browse all Calculators">🧮 Calculators</a></li>
        <li><a href="index.html#text" data-mt-cat="text" title="Browse all Text Tools">📝 Text Tools</a></li>
        <li><a href="index.html#image" data-mt-cat="image" title="Browse all Image Tools">🖼️ Image Tools</a></li>
        <li><a href="index.html#generator" data-mt-cat="generator" title="Browse all Generators">🔑 Generators</a></li>
        <li><a href="index.html#developer" data-mt-cat="developer" title="Browse all Developer Tools">💻 Developer Tools</a></li>
        <li><a href="index.html#pdf" data-mt-cat="pdf" title="Browse all PDF Tools">📄 PDF Tools</a></li>
      </ul>
    </div>

    <!-- Company column -->
    <div class="mtf-col">
      <h4>Company</h4>
      <ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms of Service</a></li>
      </ul>
    </div>

  </div><!-- /.mtf-top -->

  <hr class="mtf-divider">

  <!-- Bottom bar -->
  <div class="mtf-bottom">
    <p class="mtf-copy">
      &copy; ${year} <a href="index.html">ORKATOOLS</a>. All rights reserved.
      &nbsp;·&nbsp; <a href="privacy.html">Privacy</a>
      &nbsp;·&nbsp; <a href="terms.html">Terms</a>
    </p>
    <div class="mtf-badges">
      <span class="mtf-badge">⚡ 100% Free</span>
      <span class="mtf-badge">🔒 No Sign‑up</span>
      <span class="mtf-badge">🛠️ 36+ Tools</span>
    </div>
  </div>

</footer>
`);

  /* inject before </body> — i.e. append as last child of body */
  var tmp = document.createElement('div');
  tmp.innerHTML = HTML;
  while (tmp.firstChild) document.body.appendChild(tmp.firstChild);

  /* ── Category click → home page section ──────────────────
     Same-page hash navigation ke liye bhi smooth-scroll
     header.js ke global handler se hoga (window load /
     hashchange / click-delegation), is liye yahan dobara
     code likhne ki zaroorat nahi — bas data-mt-cat attribute
     daal diya hai taake future me highlight/analytics
     ke liye use ho sake. Make sure header.js bhi is page par
     load ho (footer.js sirf footer markup deta hai).
  ────────────────────────────────────────────────────────── */
})();