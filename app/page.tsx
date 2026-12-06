import Signup from "./signup";
import Motion from "./motion";
import Icon from "./icons";
import Image from "next/image";

function Brand(){return <a className="brand" href="#top" aria-label="BiznesXpo Earn"><Image src="/bx_horizontal_logo_light.svg" alt="BiznesXpo" width={152} height={41}/><span className="brand-sub">Earn</span></a>;}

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
  ["What happens after I register?", "Your details are reviewed before you receive instructions for eligible recording tasks. Registration does not guarantee acceptance or payment."],
  ["What should I avoid recording?", "Avoid capturing faces, private conversations, passwords, customer information or sensitive documents without explicit authorisation. Follow the instructions for each task."],
  ["Is participation compulsory?", "No. Participation is voluntary. Review the applicable terms and recording requirements before deciding."],
];
export default function Home() {
  return (
    <main className="site"><Motion />
      <section className="hero" id="top">
        <header className="nav">
          <Brand />
          <nav aria-label="Main navigation"><a href="#about">The programme</a><a href="#how">How it works</a><a href="#faq">FAQ</a></nav>
          <Signup />
        </header>
        <div className="hero-copy">
          
          <h1>Earn more doing what<br className="desktop-break"/> you already do!</h1>
          <p>Earn additional income by recording eligible tasks you already perform at work. Turn everyday expertise into a new earning opportunity, without learning an entirely new profession.</p>
          <Signup />
          <a className="sub-link" href="#how">Discover how it works <Icon direction="s"/></a>
        </div>
        <div className="hero-visual">
          <video className="hero-video" controls playsInline preload="metadata" src="/assets/Robots%20will%20also%20learn%20from%20humans%2C%20micro1%20robotics.mp4" aria-label="How robots learn from human work"/>
        </div>
        <div className="wave" aria-hidden="true"><svg viewBox="0 0 1440 280" preserveAspectRatio="none"><defs><linearGradient id="dune" x1="0" y1="0" x2="0.3" y2="1"><stop stopColor="#555"/><stop offset=".5" stopColor="#171717"/><stop offset="1" stopColor="#080808"/></linearGradient></defs><path fill="#262626" d="M0 110 Q260 195 550 110 T1440 35 V280 H0Z"/><path fill="url(#dune)" d="M0 150 Q420 240 780 130 T1440 0 V280 H0Z"/><path fill="#080808" d="M0 245 Q450 200 850 210 T1440 125 V280 H0Z"/></svg></div>
      </section>
      <section className="section about" id="about">
        <div aria-hidden="true"/>
        <div><h2>Your everyday expertise has value. Discover a new way to put it to work.</h2><p className="offset-copy">From digital workflows to everyday professional tasks, the programme gives eligible participants a way to contribute real-world work examples to AI development and earn for approved submissions.</p></div>
        <div className="metrics">{[["01","Your existing skills"],["03","Simple steps"],["100%","Voluntary participation"]].map(([n,t])=><div key={t}><span>{t}</span><strong>{n}</strong></div>)}</div>
      </section>
      <section className="feature"><div className="photo feature-photo" role="img" aria-label="Colleagues collaborating on a computer"/><div className="feature-copy"><h2>What you know.<br/>What you do.<br/>What you could earn.</h2></div></section>
      <section className="section how" id="how"><div aria-hidden="true"/><h2>Three steps.<br/>A new possibility.</h2><div className="steps">{steps.map(([n,t,d])=><article key={n}><span className="step-number">{n} /</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
      <section className="section eligibility" id="eligibility"><div aria-hidden="true"/><div><h2>Could your work be a fit?</h2><p>If you perform repeatable tasks that can be recorded safely, this opportunity may be relevant to you. You must have permission to record and share the work, and meet the programme requirements.</p><p className="notice">Register your interest. We will review your details before providing recording and submission instructions.</p><Signup /></div></section>
      <section className="section faq" id="faq"><div aria-hidden="true"/><div><h2>Good to know.</h2>{questions.map(([q,a])=><details key={q}><summary>{q}<span><Icon direction="plus"/></span></summary><p>{a}</p></details>)}</div></section>
      <footer className="big-footer"><div className="footer-main"><h2>Make more of<br/>what you do.</h2><p>Your everyday expertise could open up new earning opportunities.</p><Signup /></div><div className="footer-links"><Brand /><div><a href="#about">The programme</a><a href="#how">How it works</a><a href="#eligibility">Eligibility</a><a href="#faq">FAQs</a></div><a href="#top">Back to top <Icon direction="n"/></a></div><div className="footer-word"><Image src="/bx_horizontal_logo_light.svg" alt="BiznesXpo" width={507} height={137}/><span>Earn.</span></div><small>© 2026 BiznesXpo. Participation is subject to eligibility and applicable terms.</small></footer>
    </main>
  );
}
