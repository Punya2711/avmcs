export function downloadSingleHtmlDraft() {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AVMCS — Australian Visa & Migration Consultancy Services</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"></script>
  <style>
    :root {
      --navy: #0B0958;
      --royal: #2430A8;
      --red: #E60000;
      --coral: #FF5A4E;
      --ice: #EEF2FF;
      --blush: #FFF0F0;
      --white: #FFFFFF;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-family: 'Plus Jakarta Sans', sans-serif; color: var(--navy); background: var(--white); scroll-behavior: smooth; }
    body { overflow-x: hidden; line-height: 1.6; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    .nav-wrap { position: fixed; top: 14px; left: 0; right: 0; z-index: 50; padding: 0 16px; }
    .nav-pill { max-width: 1140px; margin: 0 auto; background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); border: 1px solid rgba(11,9,88,0.1); border-radius: 999px; padding: 10px 22px; display: flex; align-items: center; justify-content: space-between; gap: 16px; box-shadow: 0 12px 32px rgba(11,9,88,0.1); }
    .nav-links { display: flex; gap: 18px; list-style: none; flex-wrap: wrap; }
    .nav-links a { text-decoration: none; color: rgba(11,9,88,0.82); font-size: 13px; font-weight: 600; white-space: nowrap; }
    .nav-links a:hover { color: var(--red); }
    .pill-btn { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; padding: 13px 26px; font-weight: 700; font-size: 14px; text-decoration: none; border: 1.5px solid transparent; cursor: pointer; transition: background 0.25s, color 0.25s, transform 0.2s; }
    .pill-navy { background: linear-gradient(135deg, var(--navy), var(--royal)); color: var(--white); }
    .pill-navy:hover { background: linear-gradient(135deg, var(--red), var(--coral)); }
    .pill-red { background: linear-gradient(135deg, var(--red), var(--coral)); color: var(--white); }
    .pill-red:hover { background: linear-gradient(135deg, var(--navy), var(--royal)); }
    .pill-outline { background: var(--white); color: var(--navy); border-color: rgba(11,9,88,0.2); }
    .pill-outline:hover { background: var(--navy); color: var(--white); }
    .hero { padding: 120px 0 72px; background: radial-gradient(circle at top right, #FFE6E4 0%, transparent 42%), linear-gradient(180deg, #D5E3FF 0%, #EEF2FF 48%, #FFFFFF 100%); position: relative; overflow: hidden; }
    .hero h1 { font-size: clamp(2.1rem, 4.3vw, 3.6rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; max-width: 860px; margin: 0 auto 18px; text-align: center; }
    .hero p.sub { font-size: clamp(1rem, 1.4vw, 1.2rem); color: rgba(11,9,88,0.78); max-width: 720px; margin: 0 auto 28px; text-align: center; }
    .hero-cta { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 42px; }
    .hero-stage { position: relative; max-width: 1120px; margin: 0 auto; min-height: 430px; display: flex; flex-direction: column; align-items: center; }
    .hero-capsule { width: min(360px, 86vw); height: 420px; border-radius: 999px; overflow: hidden; box-shadow: 0 28px 60px rgba(11,9,88,0.18); background: linear-gradient(135deg, var(--navy), var(--royal)); position: relative; z-index: 2; }
    .checklist { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 28px; z-index: 3; }
    .check-item { background: var(--white); border: 1px solid rgba(11,9,88,0.12); border-radius: 999px; padding: 8px 16px; font-size: 13px; font-weight: 700; box-shadow: 0 8px 20px rgba(11,9,88,0.06); }
    section { padding: 80px 0; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-top: 36px; }
    .card { border-radius: 24px; padding: 28px; box-shadow: 0 18px 40px rgba(11,9,88,0.08); }
    .grad-navy { background: linear-gradient(135deg, var(--navy), var(--royal)); color: var(--white); }
    .grad-red { background: linear-gradient(135deg, var(--red), var(--coral)); color: var(--white); }
    .grad-ice { background: linear-gradient(135deg, #DCE8FF, var(--white)); border: 1px solid rgba(36,48,168,0.12); }
    .grad-blush { background: linear-gradient(135deg, #FFE4E4, var(--white)); border: 1px solid rgba(230,0,0,0.14); }
    .stat-num { font-size: 2.5rem; font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.1; }
    .stack-wrap { position: relative; max-width: 1080px; margin: 0 auto; }
    .layer-red { position: absolute; inset: 0; border-radius: 24px; background: linear-gradient(135deg, var(--red), var(--coral)); transform: rotate(-2deg); }
    .layer-blue { position: absolute; inset: 0; border-radius: 24px; background: linear-gradient(135deg, var(--royal), #4C5CE6); transform: rotate(1.8deg); }
    .layer-main { position: relative; border-radius: 24px; background: linear-gradient(135deg, #090744, #0B0958, #2430A8); color: var(--white); padding: 44px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 32px; }
    .pathway-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 28px; align-items: center; background: linear-gradient(135deg, #FFFFFF, #EEF2FF); border: 1px solid rgba(11,9,88,0.08); border-radius: 24px; padding: 28px; margin-bottom: 24px; box-shadow: 0 18px 40px rgba(11,9,88,0.07); }
    .bento { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 32px; }
    .testimonial { background: linear-gradient(180deg, #D8E6FF 0%, #EEF2FF 55%, #FFFFFF 100%); text-align: center; }
    .boarding-pass { border-radius: 24px; overflow: hidden; display: grid; grid-template-columns: 2fr 1fr; background: var(--white); box-shadow: 0 24px 60px rgba(11,9,88,0.12); border: 1px solid rgba(11,9,88,0.1); }
    .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:20px; }
    @media (max-width: 780px) { .boarding-pass { grid-template-columns: 1fr; } .nav-links { display: none; } .form-grid { grid-template-columns: 1fr; } .hero-capsule { width: 100%; height: 340px; } .layer-main { padding: 28px; } }
    footer { background: linear-gradient(180deg, #DCE8FF 0%, #2430A8 35%, #0B0958 100%); color: var(--white); padding: 72px 0 40px; }
    .white-panel { display: inline-block; background: var(--white); color: var(--navy); border-radius: 18px; padding: 14px 20px; font-weight: 800; }
    .giant-wordmark { font-size: clamp(4rem, 15vw, 11rem); font-weight: 800; line-height: 0.9; letter-spacing: -0.05em; opacity: 0.95; }
  </style>
</head>
<body>
  <div class="nav-wrap">
    <nav class="nav-pill">
      <strong style="font-size:18px;letter-spacing:-0.02em;">AVMCS</strong>
      <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#visa">Visa</a></li>
        <li><a href="#why">Why AVMCS</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a class="pill-btn pill-red" style="padding:8px 16px;font-size:12px;" href="tel:78922 84158">78922 84158</a>
    </nav>
  </div>

  <header id="home" class="hero">
    <div class="container">
      <h1>Welcome to Australian Visa &amp; Migration Consultancy Services</h1>
      <p class="sub">Your most trusted partner for global study, skilled migration, and visa pathways across Australia, New Zealand, Canada, the UK, USA, Europe, and worldwide.</p>
      <div class="hero-cta">
        <a href="#about" class="pill-btn pill-navy">Read More</a>
        <a href="#contact" class="pill-btn pill-outline">Contact Us</a>
      </div>
      <div class="hero-stage">
        <div class="hero-capsule" id="heroCapsule">
          <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;padding:24px;text-align:center;">
            Global Study &amp; Migration Pathways Worldwide
          </div>
        </div>
        <div class="checklist">
          <span class="check-item">Skilled</span>
          <span class="check-item">Family</span>
          <span class="check-item">Global Study</span>
          <span class="check-item">Spouse</span>
          <span class="check-item">Employer Sponsored</span>
        </div>
      </div>
    </div>
  </header>

  <section id="about">
    <div class="container">
      <p style="font-size:clamp(1.25rem,2.2vw,1.8rem);font-weight:700;max-width:940px;">
        We are a team of registered migration and education advisors located in Sydney and Parramatta. We guide students and skilled professionals heading abroad worldwide — including Australia, New Zealand, Canada, the UK, USA, and Europe — across study, temporary, and permanent residency pathways.
      </p>
      <div class="stats-grid">
        <div class="card grad-navy"><div class="stat-num" data-count="27" data-suffix=" Years">27 Years</div><p>Global Advisory Experience</p></div>
        <div class="card grad-red"><div class="stat-num" data-count="5000" data-suffix="+">5000+</div><p>Successful Applications</p></div>
        <div class="card grad-ice"><div class="stat-num" data-count="3" data-suffix=" Locations">3 Locations</div><p>Sydney, Parramatta &amp; Delhi</p></div>
        <div class="card grad-blush"><div class="stat-num" data-count="96" data-suffix="%">96%</div><p>Success Rate</p></div>
      </div>
    </div>
  </section>

  <section id="visa">
    <div class="container">
      <h2 style="font-size:clamp(2rem,4vw,3.2rem);font-weight:800;margin-bottom:36px;">Every visa pathway. One trusted team.</h2>
      <div class="stack-wrap" style="margin-bottom:64px;">
        <div class="layer-red"></div>
        <div class="layer-blue"></div>
        <div class="layer-main">
          <div>
            <h3 style="font-size:2rem;font-weight:800;margin-bottom:14px;">Call us for Global Study, Australian &amp; New Zealand Visas</h3>
            <a href="tel:78922 84158" class="pill-btn pill-red">Call 78922 84158</a>
          </div>
          <ul style="list-style:none;display:grid;gap:12px;font-weight:700;font-size:1.1rem;">
            <li>• General Skilled Migration</li>
            <li>• Spouse</li>
            <li>• Family</li>
            <li>• Employer Sponsored</li>
            <li>• Global Study &amp; Student Visas</li>
          </ul>
        </div>
      </div>

      <div class="pathway-row"><div><h3>Family Visa</h3><p>Settled abroad and planning to have your parents join you? Parent visas let citizens and permanent residents sponsor parents. Places are capped and queued, with waits of up to 30 years for some types.</p></div><a href="#contact" class="pill-btn pill-navy">Contact Us</a></div>
      <div class="pathway-row"><div><h3>General Skilled Migration</h3><p>Want to move abroad as a skilled permanent resident? Points-tested; independent, state/territory or family sponsored; no employer needed; occupation must be on the skilled list.</p></div><a href="#contact" class="pill-btn pill-navy">Contact Us</a></div>
      <div class="pathway-row"><div><h3>Business Skilled Migration</h3><p>Planning to join or launch a business overseas? Short-term, provisional and permanent options.</p></div><a href="#contact" class="pill-btn pill-navy">Contact Us</a></div>
      <div class="pathway-row"><div><h3>Global Student Visas</h3><p>Want to study abroad? World-class universities, vocational colleges and English language schools across Australia, the UK, Canada, the USA, Europe, and beyond.</p></div><a href="#contact" class="pill-btn pill-navy">Contact Us</a></div>
      <div class="pathway-row"><div><h3>Visa Extension &amp; Conversion</h3><p>Not all visa holders can extend or convert onshore; it depends on passport, visa conditions and destination regulations.</p></div><a href="#contact" class="pill-btn pill-navy">Contact Us</a></div>
    </div>
  </section>

  <section id="why" style="background:var(--ice);">
    <div class="container">
      <h2 style="font-size:clamp(2rem,3.5vw,2.8rem);font-weight:800;">Why work with AVMCS</h2>
      <div class="bento">
        <div class="card grad-navy"><h3>Highly Experienced</h3><p>27th year of dedicated migration and study advisory.</p></div>
        <div class="card grad-red"><h3>High Success Rate</h3><p>Expertise and meticulous attention to detail.</p></div>
        <div class="card" style="background:#fff;"><h3>Peace of Mind</h3><p>Clear guidance from consultation to grant.</p></div>
        <div class="card" style="background:#fff;"><h3>Registered Migration Advisors</h3><p>RMA Number 9683692.</p></div>
        <div class="card" style="background:#fff;"><h3>Convenient Location</h3><p>1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan, Karnataka 573202, a few minutes' walk from Parramatta station.</p></div>
      </div>
    </div>
  </section>

  <section id="reviews" class="testimonial">
    <div class="container">
      <blockquote style="font-size:clamp(1.25rem,2.4vw,1.85rem);font-weight:700;max-width:860px;margin:0 auto;">
        “Thank you very much!! We got the news we were waiting for the last 3 years. We know that you also underwent a lot of difficulties and we are sorry for that. Warm regards to you and all your team members.”
      </blockquote>
      <p style="margin-top:20px;font-weight:800;color:var(--red);">Seema Varghese</p>
    </div>
  </section>

  <section id="contact" style="background:var(--ice);">
    <div class="container">
      <form class="boarding-pass" onsubmit="event.preventDefault(); var dest=document.getElementById('destSelect').value; if(!dest){alert('Please choose a destination country.');return;} alert('Demo enquiry recorded for ' + dest + '. Call 78922 84158 for direct assistance.');">
        <div style="padding:36px;">
          <p style="font-size:12px;font-weight:800;color:var(--red);letter-spacing:0.08em;">AVMCS BOARDING PASS · GLOBAL STUDY &amp; MIGRATION ENQUIRY</p>
          <div class="form-grid">
            <input required placeholder="From: Your country" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;" />
            <select id="destSelect" required style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;background:#fff;">
              <option value="">To: Select destination country...</option>
              <option value="Australia">Australia</option>
              <option value="New Zealand">New Zealand</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United States">United States</option>
              <option value="Germany">Germany</option>
              <option value="Ireland">Ireland</option>
              <option value="Singapore">Singapore</option>
              <option value="Netherlands">Netherlands</option>
              <option value="France">France</option>
              <option value="Sweden">Sweden</option>
            </select>
            <input required placeholder="Full Name" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;" />
            <input required placeholder="Phone" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;" />
            <input required type="email" placeholder="Email" style="padding:12px;border-radius:12px;border:1px solid #cbd5e1;" />
          </div>
          <textarea required placeholder="Message" rows="4" style="width:100%;margin-top:14px;padding:12px;border-radius:12px;border:1px solid #cbd5e1;"></textarea>
          <button type="submit" class="pill-btn pill-red" style="margin-top:16px;">Submit Enquiry</button>
        </div>
        <div style="background:linear-gradient(160deg,#0B0958,#2430A8);color:#fff;padding:36px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <p style="font-size:12px;opacity:0.75;">DESTINATION</p>
            <h3 style="font-size:1.7rem;font-weight:800;">WORLDWIDE</h3>
          </div>
          <div>
            <p style="font-size:13px;">Sydney: 78922 84158</p>
            <p style="font-size:13px;">RMA Number: 9683692</p>
          </div>
        </div>
      </form>
    </div>
  </section>

  <footer>
    <div class="container">
      <div class="white-panel">AVMCS · Migration and Educational Consultants</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;margin:32px 0;">
        <div><strong>Sydney</strong><p>78922 84158 · +61 2 9893 9606</p></div>
        <div><strong>Delhi</strong><p>+91 97739 65873</p></div>
        <div><strong>Office</strong><p>1st Floor, Sri Ranga Arcade, Tanvi-Trisha Circle, Ring Rd, near Vishnu Udupi Hotel, Jaya Nagar, Hassan, Karnataka 573202 · RMA Number 9683692</p></div>
      </div>
      <div class="giant-wordmark">AVMCS</div>
    </div>
  </footer>

  <script>
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      var mm = gsap.matchMedia();
      function runResponsiveAnimations(isMobile) {
        gsap.fromTo('#heroCapsule',
          { clipPath: isMobile ? 'inset(0% 18% 0% 18% round 999px)' : 'inset(0% 24% 0% 24% round 999px)', scale: 0.95 },
          { clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1, ease: 'none',
            scrollTrigger: { trigger: '.hero-stage', start: isMobile ? 'top 76%' : 'top 58%', end: isMobile ? 'bottom 52%' : 'bottom 45%', scrub: 0.6 }
          }
        );
        gsap.utils.toArray('.check-item').forEach(function(item, idx) {
          var offsetX = isMobile ? (idx % 2 === 0 ? -36 : 36) : (idx % 2 === 0 ? -120 : 120);
          gsap.fromTo(item, { x: offsetX, y: isMobile ? -40 : -70, opacity: 0.85 }, {
            x: 0, y: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: '.hero-stage', start: isMobile ? 'top 74%' : 'top 60%', end: isMobile ? 'bottom 54%' : 'bottom 46%', scrub: 0.55 }
          });
        });
        gsap.utils.toArray('.stat-num').forEach(function(el) {
          var target = Number(el.dataset.count || 0);
          var suffix = el.dataset.suffix || '';
          var counter = { val: 0 };
          gsap.to(counter, {
            val: target, duration: 1.35, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: function() { el.textContent = Math.round(counter.val) + suffix; }
          });
        });
        gsap.utils.toArray('.pathway-row, .card').forEach(function(card) {
          gsap.from(card, {
            opacity: 0, y: isMobile ? 20 : 28, duration: 0.65, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%', once: true }
          });
        });
      }
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', function() { runResponsiveAnimations(false); });
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', function() { runResponsiveAnimations(true); });
    }
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "avmcs-homepage-draft.html";
  a.click();
  URL.revokeObjectURL(url);
}
