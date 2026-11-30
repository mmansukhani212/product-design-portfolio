/** Original project evidence and the revised fictional-data prototype remain distinct. */
export default function render(ctx) {
  const {caseNav, e, project, media, section, caseHeader, overview, preview, nextProject, next, productLink} = ctx;
  const demoUrl = 'https://mmansukhani212.github.io/rokt-competitive-intelligence-dashboard/';
  const flows = [
    {id:'account-manager', title:'Account Manager’s Flow', steps:[
      ['Find the review', 'Open the AM Review Queue and identify the forms that need attention.'],
      ['Review and submit', 'Check the prefilled data, add relationship context, and approve the record.'],
      ['Track account health', 'Return to Intelligence and filter to the manager’s accounts.']
    ]},
    {id:'decision-maker', title:'Decision Makers’ Flow', steps:[
      ['Start with the overview', 'Spot portfolio trends and accounts that need attention.'],
      ['Customize the view', 'Open At-Risk Accounts and filter by competitor and risk level.'],
      ['Explore competitor insights', 'Compare competitors, common threats, and patterns across accounts.']
    ]}
  ];
  const walkthrough = `<div class="rokt-flow-tabs">
    <div class="rokt-flow-tablist" role="tablist" aria-label="Choose an audience flow" hidden>${flows.map((flow,index)=>`<button type="button" role="tab" id="rokt-tab-${flow.id}" aria-controls="rokt-flow-${flow.id}" aria-selected="${index===0}" tabindex="${index===0 ? '0' : '-1'}">${e(flow.title)}</button>`).join('')}</div>
    ${flows.map(flow=>`<section class="rokt-flow" id="rokt-flow-${flow.id}" aria-labelledby="rokt-flow-${flow.id}-title">
      <h3 id="rokt-flow-${flow.id}-title">${e(flow.title)}</h3>
      <div class="rokt-flow-media"><video controls playsinline preload="none" width="1470" height="920" poster="/assets/rokt-flow-${flow.id}-poster.png" aria-labelledby="rokt-flow-${flow.id}-title" aria-describedby="rokt-flow-${flow.id}-steps"><source src="/assets/rokt-flow-${flow.id}.mp4" type="video/mp4">Use the link below to open this flow video.</video></div>
      <a class="text-link rokt-flow-open" href="/assets/rokt-flow-${flow.id}.mp4" target="_blank" rel="noopener">Open Flow Video <span aria-hidden="true">↗</span><span class="sr-only"> (${e(flow.title)}, opens in a new tab)</span></a>
      <ol id="rokt-flow-${flow.id}-steps">${flow.steps.map(([title,body])=>`<li><strong>${e(title)}</strong><p>${e(body)}</p></li>`).join('')}</ol>
    </section>`).join('')}</div>`;

  return `<article class="case-study rokt-case">
    ${caseHeader({
      kicker: 'Rokt | AI Powered Competitive Intelligence Dashboard',
      title: 'Turning customer conversations into actionable retention intelligence with AI',
      summary: 'An AI-powered workflow that automates churn-risk detection, centralizes competitive insights, and helps teams respond before customers leave.',
      tags: project.tags
    })}

    <div class="case-wrap">${media({
      src: '/assets/rokt-final-overview.webp',
      alt: 'Revised Rokt demo overview with portfolio metrics, competitor mention trends, risk distribution, and competitor comparisons.',
      caption: 'Demo environment with fictional accounts, activity, and financial figures, created to comply with the company’s NDA.',
      width: 1470, height: 919, className: 'case-hero-media', eager: true
    })}</div>

    ${productLink('https://mmansukhani212.github.io/rokt-competitive-intelligence-dashboard/', 'Open Dashboard Demo')}

    ${overview({
      summary: '<p>Competitor mentions and churn signals from client calls were scattered across Google Chat and personal spreadsheets, leaving gaps in the information available for retention planning.</p><p>I designed a connected workflow: Gong AI Agent flags mentions, an automated n8n workflow sends a pre-filled HubSpot questionnaire, and account managers have three days to review it before auto-submission. Real-time dashboard syncing gives stakeholders a shared view while distinguishing reviewed records from automatic submissions.</p>',
      metadata: [
        ['My role', 'Lead UX Engineer'],
        ['Design scope', 'End-to-end UX/UI, user research, AI workflow automation, CRM integration'],
        ['Target users', 'Account managers and stakeholders planning client-retention actions'],
        ['Team', 'GTM sales representatives, developers, and the finance team'],
        ['Duration', 'July–September 2026']
      ],
      outcome: {title: '83% reported increase in response rate', body: 'An increase in the existing churn-risk response rate, reported from the new system. Automated competitive insights and real-time shared reporting gave retention stakeholders a centralized basis for action.'}
    })}

    <div class="case-reading-layout">
      ${caseNav([
        'rokt-problem',
        'rokt-evidence',
        'rokt-workflow',
        'rokt-review',
        'rokt-testing',
        'rokt-dashboard',
        'rokt-impact',
        'rokt-reflection'
      ])}
      <div class="case-reading-content rokt-story">

      ${section({id:'rokt-problem',title:'Churn signals were being recorded but not reported in time.',body:`
        <div class="case-prose"><p>Gong recorded client calls, but competitor and churn mentions reached retention decision-makers only when an account manager passed them on. Updates arrived through Google Chat and personal spreadsheets, leaving stakeholders without a shared view of what had been heard or needed attention. Important signals could slip through the cracks or reach the right people too late to act.</p></div>
        <figure class="rokt-before-map">
          <ol>
            <li><span>01 · Recorded</span><strong>Client conversation in Gong</strong><p>Competitor mentions and churn signals raised by clients are recorded in Gong calls.</p></li>
            <li class="rokt-friction"><span>02 · Relayed manually</span><strong>Google Chat/Spreadsheet</strong><p>Account managers must notice, interpret, and manually report them in time.</p></li>
            <li><span>03 · Reassembled</span><strong>Stakeholders piece it together</strong><p>Scattered records leave signals unseen and delay responses to clients.</p></li>
          </ol>
        </figure>
        <p class="rokt-hmw"><span>How might we</span> capture important churn signals and make them accessible to the right stakeholders in time for informed retention decisions?</p>`})}

      ${section({id:'rokt-evidence',title:'Manual reporting was the bottleneck.',body:`
        <p class="rokt-research-methods" aria-label="Research methods"><strong>8 team lead interviews</strong><strong>15 account manager interviews</strong></p>
        <div class="case-prose"><p>I examined reporting bottlenecks and what teams needed to act on churn signals.</p></div>
        <div class="rokt-research-pairs">
          <div class="rokt-pairs-heading" aria-hidden="true"><span>Research Insight</span><span></span><span>Design Implication</span></div>
          <div class="rokt-research-pair" role="group" aria-labelledby="rokt-insight-effort">
            <div class="rokt-research-finding"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="M9 11h6m-6 4h6"/></svg><div><span class="rokt-pair-mobile-label">Research Insight</span><h3 id="rokt-insight-effort">Less time to report</h3><p>Manual reporting competed with account managers’ other priorities.</p></div></div>
            <span class="rokt-pair-arrow" aria-hidden="true">→</span>
            <div class="rokt-research-response"><span class="rokt-pair-mobile-label">Design Implication</span><ul class="rokt-research-goals" aria-label="Design goals"><li>Lower Effort</li><li>Human Context</li></ul><p>Minimize reporting effort while letting managers validate signals and add context.</p></div>
          </div>
          <div class="rokt-research-pair" role="group" aria-labelledby="rokt-insight-fragments">
            <div class="rokt-research-finding"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14H6l-4 4V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M8 18h10l4 4V10a2 2 0 0 0-2-2"/></svg><div><span class="rokt-pair-mobile-label">Research Insight</span><h3 id="rokt-insight-fragments">Information in fragments</h3><p>Signals arrived across Google Chat and personal spreadsheets.</p></div></div>
            <span class="rokt-pair-arrow" aria-hidden="true">→</span>
            <div class="rokt-research-response"><span class="rokt-pair-mobile-label">Design Implication</span><ul class="rokt-research-goals" aria-label="Design goals"><li>Timely Access</li><li>Shared Visibility</li></ul><p>Give stakeholders timely access to a shared view of competitor mentions and churn risk.</p></div>
          </div>
          <div class="rokt-research-pair" role="group" aria-labelledby="rokt-insight-handoff">
            <div class="rokt-research-finding"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/></svg><div><span class="rokt-pair-mobile-label">Research Insight</span><h3 id="rokt-insight-handoff">A handoff that could stall</h3><p>In the manual process, a form cannot submit without account-manager input.</p></div></div>
            <span class="rokt-pair-arrow" aria-hidden="true">→</span>
            <div class="rokt-research-response"><span class="rokt-pair-mobile-label">Design Implication</span><ul class="rokt-research-goals" aria-label="Design goals"><li>Continuity</li><li>Clear Status</li></ul><p>Keep signals moving when managers are unavailable, with validation status clearly visible.</p></div>
          </div>
        </div>`})}

      ${section({id:'rokt-workflow',title:'Automate the reporting process, with room for human review',body:`
        <div class="case-prose"><p>The workflow prepopulates a HubSpot questionnaire with detected competitor mentions and churn signals from client calls, gives the relevant account manager three days to review, and syncs the collected information in real time. Automatic submission keeps information moving, helping decision makers form a retention plan in time.</p></div>
        <figure class="rokt-system-map" aria-label="Reconstructed detection, review and reporting workflow">
          <ol class="rokt-pipeline"><li><span>01</span><strong>AI trackers</strong><p>Flag competitor and churn mentions in Gong.</p></li><li><span>02</span><strong>n8n → HubSpot</strong><p>Send a prefilled questionnaire to the relevant manager.</p></li></ol>
          <div class="rokt-review-gate"><span>03 · Three-day review window</span><strong>Account manager reviews the prepared record</strong></div>
          <div class="rokt-branches"><div><span>Manager responds</span><strong>Reviewed information proceeds</strong><p>Human context accompanies the detected signal.</p></div><div><span>No action by deadline</span><strong>AI summarized details submit automatically</strong><p>Managers can update the information after submission.</p></div></div>
          <div class="rokt-converge"><span>04 · Real-time sync</span><strong>Company-wide dashboard</strong><p>A shared starting point for retention planning.</p></div>
        </figure>`})}

      ${section({id:'rokt-review',title:'Two paths to a shared view of churn risk.',body:`
        <div class="case-prose"><p>I designed the final user flow of the centralized dashboard around two audiences: account managers who supply relationship context, and decision makers who need a timely view of client risk. Prefilled records keep manual input focused on validation and additional context, helping signals reach the people planning a retention response with less effort from account managers.</p><p>The queue makes reviews easy to find; the dashboard connects account-level detail with portfolio and competitor patterns. Managers can revisit submitted information to add context as the client relationship evolves.</p></div>
        ${walkthrough}`})}

      ${section({id:'rokt-testing',title:'Testing made context the next priority.',body:`
        <p class="rokt-research-methods rokt-testing-methods" aria-label="Testing participants and method"><strong>5 team leads</strong><strong>11 account managers</strong><span>Live usability sessions · Dashboard + data quality</span></p>
        <div class="case-prose"><p>Participants found the dashboard intuitive and informative. Two changes would make the data easier to trust.</p></div>
        <div class="rokt-testing-pairs">
          <div class="rokt-testing-heading" aria-hidden="true"><span>Feedback</span><span></span><span>What I Changed</span></div>
          <div class="rokt-testing-pair" role="group" aria-labelledby="rokt-feedback-source">
            <div class="rokt-testing-feedback"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg><span class="rokt-testing-label">Source Context</span><h3 id="rokt-feedback-source">Reviewers needed the original call context.</h3><p>They wanted to check the AI summary against the source before judging a signal’s relevance.</p></div>
            <span class="rokt-testing-arrow" aria-hidden="true">→</span>
            <div class="rokt-testing-change"><span class="rokt-testing-label rokt-testing-mobile-label">What I Changed</span><h3>Link each signal to its source.</h3><p>Added a direct link to the triggering Gong recording so managers can verify the AI summary.</p>
              ${media({src:'/assets/rokt-review-recording-context.png',alt:'Account Information section showing the Gong Call Recording button above the account name, account manager, client call date, and recording reference fields.',width:1482,height:328,className:'rokt-testing-recording'})}
            </div>
          </div>
          <div class="rokt-testing-pair" role="group" aria-labelledby="rokt-feedback-intent">
            <div class="rokt-testing-feedback"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 5h16M7 12h10m-7 7h4"/></svg><span class="rokt-testing-label">Switching Intent</span><h3 id="rokt-feedback-intent">Competitor mentions weren’t always churn risks.</h3><p>Neutral or historical references could be mistaken for active switching intent and trigger the workflow for false positives.</p></div>
            <span class="rokt-testing-arrow" aria-hidden="true">→</span>
            <div class="rokt-testing-change"><span class="rokt-testing-label rokt-testing-mobile-label">What I Changed</span><h3>Refine the Gong AI trackers.</h3><p>In working sessions, I used account-manager edge cases to capture nuanced mentions and filter false positives.</p>
              <figure class="rokt-scope" aria-label="Refining the Gong AI trackers"><ol><li><span>Starting scope</span><strong>Competitor mentions</strong></li><li><span>Time window</span><strong>Last 180 days</strong></li><li><span>Context</span><strong>Client nuance + AM edge cases</strong></li><li><span>Relevance</span><strong>Filter false positives</strong></li></ol></figure>
            </div>
          </div>
        </div>`})}

      ${section({id:'rokt-dashboard',title:'One workspace for signals, review, and retention planning.',body:`
        <div class="case-prose"><p>The platform brings AI-detected competitor and churn signals into one shared workspace, with account-manager review, real-time updates, and visible review status. Account managers validate prefilled records and add relationship context. Decision makers use the overview, searchable intelligence, and filters to prioritize at-risk accounts, compare competitor patterns, and investigate the evidence behind each signal before forming a retention plan.</p></div>
        <ol class="rokt-demo-path"><li><strong>AM Review Queue</strong><span>Validate the signals</span></li><li><strong>At-Risk Accounts</strong><span>Prioritize a response</span></li><li><strong>Competitor Insights</strong><span>Understand the patterns</span></li></ol>
        ${preview({id:'rokt-demo',title:'Try the demo here',src:demoUrl,externalUrl:demoUrl,image:'/assets/rokt-final-review-queue.webp',alt:'Static fallback of the fictional-data AM queue with deadlines, remaining time, review status and three-day submission policy.',width:1470,height:919,loadLabel:'Load Dashboard Demo'})}`})}

      ${section({id:'rokt-impact',title:'Less reporting effort. Faster retention planning.',body:`
        <div class="rokt-impact-ledger"><div><span>Before</span><strong>Manual reporting across separate channels</strong></div><span class="rokt-impact-arrow" aria-hidden="true">→</span><div><span>After</span><strong>Automated reporting with real-time shared visibility</strong></div></div>
        <div class="case-prose"><p>Automating competitor-mention reporting reduced the manual effort required from account managers. Signals synced in real time to one centralized dashboard, reaching decision makers sooner and giving them the information they needed to form retention plans and respond to churn risk faster.</p><p>The project reported an <strong>83% increase in the existing churn-risk response rate.</strong></p></div>`})}

      ${section({id:'rokt-reflection',title:'Two lessons I’ll take forward.',body:`
        <div class="rokt-reflections">
          <div><h3>The best UX improvements aren't always new interfaces.</h3><p>This project challenged me to think beyond screens and interactions. The core problem wasn't a poorly designed interface, but a fragmented process across multiple tools. I learned that meaningful UX improvements sometimes come from redesigning the underlying workflow rather than introducing another standalone product.</p></div>
          <div><h3>Automation should reduce effort, not eliminate human judgment.</h3><p>Automating competitive intelligence taught me the importance of balancing efficiency with trust. While AI helped identify and capture signals at scale, preserving human validation ensured that insights remained reliable and actionable. I learned to design systems that use automation without losing the contextual understanding people bring to decision-making.</p></div>
        </div>`})}

      </div>
    </div>
    ${nextProject(next)}
  </article>`;
}
