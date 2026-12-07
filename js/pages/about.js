export function renderAbout() {
  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <span class="eyebrow">01 / ABOUT CODERSSPOT TECH</span>
          <h1 class="section-title" style="max-width:800px;">
            A multidisciplinary studio where <span class="text-orange">creative craft</span> and <span class="text-sky">software engineering</span> converge.
          </h1>
          <p class="section-lead" style="margin-bottom:56px;">
            Most agencies either make things look good or make them work. We built CodersSpot Tech to eliminate the gap between brand storytelling, high-speed engineering, and measurable growth consultancy.
          </p>

          <div class="split-layout">
            <div>
              <h2 style="font-size:1.85rem; margin-bottom:18px;">Built for modern, high-velocity brands.</h2>
              <p style="color:var(--text-secondary); margin-bottom:18px;">
                From our studio, we partner with startups, scale-ups, and ambitious founders worldwide. Whether we are cutting a 45-second launch film, designing an unforgettable geometric logo, shipping a React/JS web app, or structuring a paid acquisition funnel, every deliverable is held to one standard: clarity and conversion.
              </p>
              <p style="color:var(--text-secondary); margin-bottom:28px;">
                We intentionally reject bloated templates and visual clutter. Our design philosophy relies on disciplined typography, clean whitespace, and intentional color weight—creating digital experiences that feel unmistakably futuristic.
              </p>
              <a href="#/projects" class="btn btn-primary">See Our Work &rarr;</a>
            </div>

            <div class="orange-feature-block">
              <p class="hero-panel-kicker">Our Operating Principle</p>
              <h3>One Team. Zero Handoff Friction.</h3>
              <p>
                When your video editor, graphic designer, web developer, app engineer, and marketing strategist sit in the same sprint, launches happen in weeks instead of quarters.
              </p>
              <ul class="hero-panel-list">
                <li>Dedicated Creative &amp; Engineering Pod</li>
                <li>Weekly Sprint Demos &amp; Transparent Metrics</li>
                <li>Built for Speed, Retention &amp; ROI</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <span class="eyebrow eyebrow-orange">02 / HOW WE WORK</span>
          <h2 class="section-title">From raw idea to market dominance.</h2>

          <div class="process-grid">
            <div class="process-step">
              <p class="process-num">01</p>
              <h3>Discover &amp; Audit</h3>
              <p>We map your audience, competitors, brand voice, and technical bottlenecks to define clear growth targets.</p>
            </div>
            <div class="process-step">
              <p class="process-num">02</p>
              <h3>Architect &amp; Brand</h3>
              <p>We craft your logo, visual system, UI/UX wireframes, and content hooks before a single line of production code ships.</p>
            </div>
            <div class="process-step">
              <p class="process-num">03</p>
              <h3>Produce &amp; Engineer</h3>
              <p>Video editing, graphic assets, web platforms, and mobile apps are built in parallel with ruthless attention to speed.</p>
            </div>
            <div class="process-step">
              <p class="process-num">04</p>
              <h3>Launch &amp; Scale</h3>
              <p>Our marketing consultancy team activates paid media, SEO, and conversion experiments to compound your ROI.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cta-band">
            <div>
              <h2>Want a studio that executes end-to-end?</h2>
              <p>Tell us where your brand is headed and we will assemble the exact creative and technical roadmap.</p>
            </div>
            <a href="#/contact" class="btn btn-white">Work With Us &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}
