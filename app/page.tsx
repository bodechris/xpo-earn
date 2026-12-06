const steps = [
  ["01", "Check your eligibility", "Tell us about your work and the kinds of tasks you perform."],
  ["02", "Record eligible tasks", "Follow the recording guidelines and only capture work you have permission to share."],
  ["03", "Earn for approved work", "Submit recordings for review. Eligible, approved submissions can qualify for payment."],
];
const questions = [
  ["What is the programme for?", "The programme collects examples of real-world work that may be used to develop and evaluate AI systems."],
  ["Do I need to change how I work?", "The idea is to capture eligible tasks you already perform, following the specific recording instructions."],
  ["Can I record confidential work?", "No. Do not record confidential information, personal data, client materials or anything you are not authorised to share."],
  ["How much can I earn?", "Rates, eligibility, available tasks and payment conditions depend on the opportunity. These must be confirmed before participation."],
  ["Is participation compulsory?", "No. Participation is voluntary. Review the applicable terms and recording requirements before deciding."],
];
export default function Home() {
  return (
    <main className="site">
      <section className="hero" id="top">
        <header className="nav">
          <a className="brand" href="#top"><span className="mark">↗</span> BiznesXpo<span className="brand-sub">Earn</span></a>
          <nav aria-label="Main navigation"><a href="#about">The programme</a><a href="#how">How it works</a><a href="#faq">FAQ</a></nav>
          <a className="pill light" href="#eligibility">Explore eligibility <span>↗</span></a>
        </header>
        <div className="hero-copy">
          <span className="eyebrow"><i/> A new way to earn · BiznesXpo</span>
          <h1>Earn more doing what<br className="desktop-break"/> you already do!</h1>
          <p>Earn additional income by recording eligible tasks you already perform at work. Turn everyday expertise into a new earning opportunity, without learning an entirely new profession.</p>
          <a className="pill dark" href="#eligibility">Check your eligibility <span>↗</span></a>
          <a className="sub-link" href="#how">Discover how it works ↓</a>
        </div>
        <div className="hero-visual">
          <div className="photo hero-photo" role="img" aria-label="Professional working on a laptop at a desk"/>
          <div className="photo-shade"/>
          <div className="visual-top"><span><i/> EVERYDAY EXPERTISE</span><span>01 — 03</span></div>
          <div className="visual-bottom"><span>YOUR WORK.<br/>NEW POSSIBILITIES.</span><span className="record"><i/> A new perspective on work</span></div>
        </div>
        <div className="wave" aria-hidden="true"><svg viewBox="0 0 1440 280" preserveAspectRatio="none"><defs><linearGradient id="dune" x1="0" y1="0" x2="0.3" y2="1"><stop stopColor="#555"/><stop offset=".5" stopColor="#171717"/><stop offset="1" stopColor="#080808"/></linearGradient></defs><path fill="#262626" d="M0 110 Q260 195 550 110 T1440 35 V280 H0Z"/><path fill="url(#dune)" d="M0 150 Q420 240 780 130 T1440 0 V280 H0Z"/><path fill="#080808" d="M0 245 Q450 200 850 210 T1440 125 V280 H0Z"/></svg></div>
      </section>
      <section className="section about" id="about">
        <div className="section-tag">01 / THE OPPORTUNITY</div>
        <div><h2>Your everyday expertise has value. Discover a new way to put it to work.</h2><p className="offset-copy">From digital workflows to everyday professional tasks, the programme gives eligible participants a way to contribute real-world work examples to AI development and earn for approved submissions.</p></div>
        <div className="metrics">{[["01","Your existing skills"],["03","Simple steps"],["100%","Voluntary participation"]].map(([n,t])=><div key={t}><span>{t}</span><strong>{n}</strong></div>)}</div>
      </section>
      <section className="feature"><div className="photo feature-photo" role="img" aria-label="Colleagues collaborating on a computer"/><div className="feature-copy"><span className="eyebrow">WORK WITH PURPOSE</span><h2>What you know.<br/>What you do.<br/>What you could earn.</h2></div></section>
      <section className="section how" id="how"><div className="section-tag">02 / THE PROCESS</div><h2>Three steps.<br/>A new possibility.</h2><div className="steps">{steps.map(([n,t,d])=><article key={n}><span className="step-number">{n} /</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
      <section className="section eligibility" id="eligibility"><div className="section-tag">03 / GET STARTED</div><div><h2>Could your work be a fit?</h2><p>If you perform repeatable tasks that can be recorded safely, this opportunity may be relevant to you. You must have permission to record and share the work, and meet the programme requirements.</p><p className="notice">Applications are not open on this page yet. Check back for registration details.</p><a className="pill dark" href="#faq">Read the FAQs <span>↗</span></a></div></section>
      <section className="section faq" id="faq"><div className="section-tag">04 / YOUR QUESTIONS</div><div><h2>Good to know.</h2>{questions.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
      <footer><a className="brand" href="#top"><span className="mark">↗</span> BiznesXpo Earn</a><span>Everyday work. New opportunities.</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
