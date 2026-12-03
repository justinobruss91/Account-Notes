/* Rough product brief. Plain content: edit the BRIEF object to change the page. */
(function () {
  const AN = window.AN;
  const { html } = window.htmPreact;
  const { Icon, Badge } = AN;

  const BRIEF = {
    title: 'Account Notes',
    subtitle: 'Product brief · draft',
    updated: 'Dec 2026',
    summary:
      'Account Notes is how chain-level direction reaches Territory Managers (TMs) in Apex. Today that direction is spread across Account Notes, the Related tab, Teams, email and shared drives. This work builds on what already works in Apex — the Hot Topic and “P” categories, and files attached on the account — to give TMs one dependable place for current chain information, and to give Account Managers (AMs, also called Selling Managers) a simple way to publish it once.',
    objectives: [
      ['One dependable place', 'TMs know where current chain information lives and can open it in a tap, including before a visit starts.'],
      ['Quick to scan', 'Each category leads with a short summary, then details and the files that support it.'],
      ['Files where they are needed', 'Planograms, POS guides and decks sit next to the guidance that references them.'],
      ['Publish once', 'AMs create and update notes in one guided flow in Salesforce, with a preview of exactly what TMs will see.'],
      ['Confidence it landed', 'AMs can see which categories TMs have opened, so they rely less on repeating messages across channels.'],
    ],
    painPoints: [
      { who: 'TM', title: 'Information lives in several places', body: 'Direction arrives through Account Notes, Related files, Teams, email and shared drives.', stat: '7 of 10 TMs cited too many channels; 8 of 10 found it hard to tell where the current information lives.' },
      { who: 'TM', title: 'Notes and files are in separate views', body: 'Notes often refer to files that are kept in the Related tab, so TMs move between screens to put the two together.' },
      { who: 'TM', title: 'Pre-visit access', body: 'Account Notes opens from a started visit, while Related is available beforehand. Preparing ahead can mean starting and cancelling a visit.' },
      { who: 'TM', title: 'Long-form notes take time to scan', body: 'Plain-text notes make it harder to spot what changed or what to do first during a visit-heavy day.' },
      { who: 'AM', title: 'Text-only authoring', body: 'Notes support plain text, so links, images and files are shared through other channels alongside them.' },
      { who: 'AM', title: 'Unclear whether messages landed', body: 'AMs repeat the same message across channels to be sure it is seen.', stat: '10 of 11 Selling Managers surveyed send the same information through more than one channel at least sometimes.' },
    ],
    efforts: [
      { n: 1, exp: 'quick', name: 'Enhancement: Related on Dashboard', when: 'Near term · ~1–2 months', addresses: ['Notes and files are in separate views', 'Information lives in several places'] },
      { n: 2, exp: 'tm', name: 'TM: Updated Account Notes', when: 'Longer term · ~3–6 months', addresses: ['Long-form notes take time to scan', 'Pre-visit access', 'Notes and files are in separate views'] },
      { n: 3, exp: 'am', name: 'AM: Guided Publishing', when: 'Longer term · ~3–6 months, in parallel with #2', addresses: ['Text-only authoring', 'Unclear whether messages landed', 'Information lives in several places'] },
    ],
    principles: [
      'Keep the Hot Topic + “P” categories TMs already know.',
      'Build on existing Apex and Salesforce data (account hierarchy, attached files) rather than adding a new channel.',
      'Same content, same structure for AMs and TMs (what AMs preview is what TMs see).',
      'Start small, learn from the Enhancement, then expand.',
    ],
    measures: [
      'TMs can find the current file for a directive in one or two taps.',
      'Fewer “where is this?” follow-up questions to AMs.',
      'Share of TMs who open updated categories before or during their next visit.',
      'Fewer channels AMs use to send the same message.',
    ],
    openQuestions: [
      'Should HQ notes replace store-level notes, or show alongside them?',
      'Which regions or states should be selectable when AMs publish?',
      'How should older Related files be retired or archived?',
      'What review data are AMs comfortable seeing, and at what level (store, region, chain)?',
    ],
    sources: 'Based on the TM and SM survey readout, the stakeholder workshop, and the Pain Points & Solutions FigJam.',
  };

  const Section = ({ icon, title, children }) => html`
    <article class="slds-card an-brief__card">
      <h2 class="an-brief__h"><${Icon} name=${icon} size="small" /> ${title}</h2>
      ${children}
    </article>`;

  AN.Brief = () => {
    const b = BRIEF;
    return html`<div class="an-brief">
      <header class="an-brief__hero slds-card">
        <div class="slds-grow">
          <div class="an-step">${b.subtitle} · ${b.updated}</div>
          <h1 class="an-brief__title">${b.title}</h1>
          <p class="an-brief__summary">${b.summary}</p>
        </div>
      </header>

      <${Section} icon="target" title="Objectives">
        <ol class="an-brief__objectives">${b.objectives.map(([t, d], i) => html`
          <li><span class="an-road__n">${i + 1}</span><div><b>${t}</b><p class="an-meta">${d}</p></div></li>`)}</ol>
      </${Section}>

      <${Section} icon="topic" title="Pain points being addressed">
        <div class="an-brief__pains">${b.painPoints.map((p) => html`
          <div class="an-brief__pain">
            <${Badge} tone=${p.who === 'TM' ? 'info' : 'success'}>${p.who === 'TM' ? 'Territory Manager' : 'Account Manager'}</${Badge}>
            <b>${p.title}</b>
            <p class="an-meta">${p.body}</p>
            ${p.stat ? html`<p class="an-brief__stat"><${Icon} name="chart" size="xx-small" /> ${p.stat}</p>` : null}
          </div>`)}</div>
      </${Section}>

      <${Section} icon="layers" title="Approach">
        <div class="an-brief__efforts">${b.efforts.map((e) => html`
          <button class="an-brief__effort" onClick=${() => (location.hash = e.exp)}>
            <span class="slds-grid slds-grid_vertical-align-center"><span class="an-road__n">${e.n}</span><b class="slds-grow">${e.name}</b></span>
            <span class="an-meta">${e.when}</span>
            <span class="an-brief__addr">Addresses: ${e.addresses.join(' · ')}</span>
            <span class="an-link">View in prototype →</span>
          </button>`)}</div>
        <a class="an-link" href="#sequence">See the suggested sequence →</a>
      </${Section}>

      <div class="an-brief__cols">
        <${Section} icon="rules" title="Guiding principles"><ul class="an-brief__list">${b.principles.map((t) => html`<li>${t}</li>`)}</ul></${Section}>
        <${Section} icon="success" title="How we'll know it's working"><ul class="an-brief__list">${b.measures.map((t) => html`<li>${t}</li>`)}</ul></${Section}>
        <${Section} icon="question" title="Open questions"><ul class="an-brief__list">${b.openQuestions.map((t) => html`<li>${t}</li>`)}</ul></${Section}>
      </div>
      <p class="an-meta an-brief__sources">${b.sources}</p>
    </div>`;
  };
})();
