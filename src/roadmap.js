/* Rough stairstep roadmap. Durations are placeholders to show sequencing and
 * relative complexity, not estimates. Edit PHASES to change the picture. */
(function () {
  const AN = window.AN;
  const { html } = window.htmPreact;
  const { Icon, Badge } = AN;

  const TOTAL = 9; // months shown on the axis
  const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']; // axis starts Dec 2026
  const monthName = (m) => MONTHS[m] + (m === 0 ? ' 2026' : ' 2027');

  // start: month the work begins; min/max: rough dev-cycle range in months
  // step: 1 = lower complexity, 2 = higher complexity (height on the stairs)
  const PHASES = [
    { n: 1, exp: 'quick', name: 'Enhancement: Related on Dashboard', who: 'Apex (TM)', start: 0, min: 1, max: 2, step: 1,
      scope: ['Related Files section on the Visit Dashboard', 'Inline links from note text to files', 'In-app file preview'],
      why: 'Nearest-term and easiest: uses the existing Related files, so there is no new content model and AM workflows stay the same.' },
    { n: 2, exp: 'tm', name: 'TM: Updated Account Notes', who: 'Apex (TM)', start: 2, min: 3, max: 6, step: 2,
      scope: ['Hot Topic + 5 Ps with summaries', 'Files organized by category', 'Pre-visit access (no visit timer)', '“Updated” badges + reviewed logging'],
      why: 'Longer-term 2027 work: needs a structured notes model and new Apex screens.' },
    { n: 3, exp: 'am', name: 'AM: Guided Publishing', who: 'Salesforce (AM)', start: 2, min: 3, max: 6, step: 2,
      scope: ['Account Notes tab on the HQ record', 'Step-by-step wizard with file drop zones', 'Live iPad preview + audience targeting', 'Reviewed % reporting'],
      why: 'Runs in parallel with #2: it produces the structured content that #2 displays, so they ship together.' },
  ];

  const pct = (m) => `${(m / TOTAL) * 100}%`;

  AN.Roadmap = () => {
    const go = (id) => { location.hash = id; };
    // rows top→bottom: higher-complexity phases on top, so the chart climbs left→right
    const rows = [...PHASES].sort((a, b) => b.step - a.step || a.n - b.n);
    return html`<div class="an-road">
      <article class="slds-card an-road__card">
        <header class="an-road__head">
          <div>
            <h2 class="slds-text-heading_medium"><b>Account Notes — rough sequencing</b></h2>
            <p class="an-meta">Starts with a small, low-risk enhancement now, then the larger TM and AM changes run in parallel through 2027. Dates are placeholders to show order and relative size, not estimates.</p>
          </div>
          <div class="an-road__legend">
            <span><i class="an-road__swatch"></i>Likely</span>
            <span><i class="an-road__swatch an-road__swatch_range"></i>Could run to</span>
          </div>
        </header>

        <div class="an-road__chart">
          <div class="an-road__ylabels">
            <span class="an-road__ylab" style="grid-row: 1 / span 2">Higher<br/>complexity</span>
            <span class="an-road__ylab" style="grid-row: 3">Lower<br/>complexity</span>
          </div>
          <div class="an-road__plot">
            ${Array.from({ length: TOTAL + 1 }, (_, m) => html`<span class="an-road__grid" style=${`left:${pct(m)}`}></span>`)}
            <svg class="an-road__stairs" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
              <polygon points=${`0,300 0,200 ${(2 / TOTAL) * 800},200 ${(2 / TOTAL) * 800},0 800,0 800,300`} />
            </svg>
            ${rows.map((p, i) => html`
              <div class="an-road__row" style=${`top:${(i / 3) * 100}%`}>
                <button class="an-road__bar" style=${`left:${pct(p.start)};width:${pct(p.max)}`} onClick=${() => go(p.exp)} title="Open this experience in the prototype">
                  <span class="an-road__solid" style=${`width:${(p.min / p.max) * 100}%`}></span>
                  <span class="an-road__label"><span class="an-road__n">${p.n}</span>${p.max / TOTAL >= 0.3 ? html`<b>${p.name}</b><span class="an-road__dur">${p.min}–${p.max} mo</span>` : null}</span>
                </button>
                ${p.max / TOTAL < 0.3 ? html`<span class="an-road__outside" style=${`left:calc(${pct(p.start + p.max)} + 0.75rem)`}><b>${p.name}</b><span class="an-road__dur">${p.min}–${p.max} mo</span></span>` : null}
              </div>`)}
            <div class="an-road__parallel" style=${`left:calc(${pct(2)} - 0.25rem); top:4%; height:58%`} title="Run in parallel"></div>
          </div>
        </div>
        <div class="an-road__axis">
          <span class="an-road__axis-pad"></span>
          <div class="an-road__ticks">${Array.from({ length: TOTAL + 1 }, (_, m) => html`<span style=${`left:${pct(m)}`}>${MONTHS[m]}${m <= 1 ? html`<small>${m ? '2027' : '2026'}</small>` : null}</span>`)}</div>
        </div>
      </article>

      <div class="an-road__phases">${PHASES.map((p) => html`
        <article class="slds-card an-road__phase">
          <div class="slds-grid slds-grid_vertical-align-center slds-m-bottom_x-small">
            <span class="an-road__n">${p.n}</span>
            <h3 class="slds-text-heading_small slds-grow"><b>${p.name}</b></h3>
          </div>
          <div class="an-road__tags">
            <${Badge}>${p.who}</${Badge}>
            <${Badge} tone=${p.step === 1 ? 'success' : 'info'}>${p.step === 1 ? 'Lower complexity' : 'Higher complexity'}</${Badge}>
            <${Badge}>${p.min}–${p.max} months · starts ~${monthName(p.start)}</${Badge}>
          </div>
          <ul class="an-road__scope">${p.scope.map((s) => html`<li><${Icon} name="check" size="xx-small" /> ${s}</li>`)}</ul>
          <p class="an-meta">${p.why}</p>
          <button class="slds-button slds-m-top_small" onClick=${() => go(p.exp)}>View in prototype →</button>
        </article>`)}</div>
    </div>`;
  };
})();
