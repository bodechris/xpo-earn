import Signup from "./signup";
import Motion from "./motion";
import EligibleWork from "./eligible-work";
import Icon from "./icons";
import Image from "next/image";

function SectionLabel({number,children}:{number:string;children:React.ReactNode}){return <div className="editorial-label"><span className="editorial-index">{number}</span><span className="editorial-line" aria-hidden="true"/><span>{children}</span></div>;}

function Brand(){return <a className="brand" href="#top" aria-label="BiznesXpo Earn"><Image src="/bx_horizontal_logo_light.svg" alt="BiznesXpo" width={152} height={41}/><span className="brand-sub">Earn</span></a>;}

const steps = [
  ["01", "Check your eligibility", "Confirm your work is eligible, you own a supported phone and you can record at least 12 hours per week."],
  ["02", "Record eligible tasks", "Follow the recording guidelines and only capture work you have permission to share."],
  ["03", "Earn for approved work", "Submit recordings for review. Eligible, approved submissions can qualify for payment."],
];
const questions = [
  ["What is the programme for?", "The programme collects examples of real-world work that may be used to develop and evaluate AI systems."],
  ["Do I need to change how I work?", "The idea is to capture eligible tasks you already perform, following the specific recording instructions."],
  ["What type of work qualifies?", "Genuine hands-on tasks at commercial workplaces of registered businesses, in eligible countries. Household tasks, office or computer work and staged activity are not accepted."],
  ["How many hours do I need to commit each week?", "You must be able to consistently record at least 12 hours per week. Applications below this minimum are not accepted. Meeting the minimum does not guarantee approval."],
  ["Which phones are supported?", "You must use your own iPhone 12 or newer, Samsung Galaxy S21 or newer, or Google Pixel 6 or newer. Other phones, GoPros, smart glasses and other cameras are not supported."],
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
          <nav aria-label="Main navigation"><a href="#about">The programme</a><a href="#how">How it works</a><a href="#eligibility">Eligibility</a><a href="#faq">FAQ</a></nav>
          <Signup />
        </header>
        <div className="hero-copy">
          
          <h1>Earn more doing what<br className="desktop-break"/> you already do!</h1>
          <p>Earn additional income by recording eligible tasks you already perform at work. Turn everyday expertise into a new earning opportunity, without learning an entirely new profession. A minimum of 12 recording hours per week is required.</p>
          <div className="hero-actions"><Signup /><a className="pill eligibility-button" href="#eligibility">Check if you’re eligible <Icon direction="s"/></a></div>
        </div>
        <div className="programme-discovery">
          <h2>Learn how this<br className="desktop-break"/> programme works.</h2>
          <a className="pill discovery-button" href="#how">Discover how it works <Icon direction="s"/></a>
        </div>
        <div className="hero-visual">
          <video className="hero-video" controls playsInline preload="auto" src="/assets/robots-will-learn-from-humans.mp4#t=2" aria-label="How robots learn from human work"/>
        </div>
        <div className="wave" aria-hidden="true"><svg viewBox="0 0 1440 280" preserveAspectRatio="none"><defs><linearGradient id="dune" x1="0" y1="0" x2="0.3" y2="1"><stop stopColor="#555"/><stop offset=".5" stopColor="#171717"/><stop offset="1" stopColor="#080808"/></linearGradient></defs><path fill="#262626" d="M0 110 Q260 195 550 110 T1440 35 V280 H0Z"/><path fill="url(#dune)" d="M0 150 Q420 240 780 130 T1440 0 V280 H0Z"/><path fill="#080808" d="M0 245 Q450 200 850 210 T1440 125 V280 H0Z"/></svg></div>
      </section>
      <section className="section about" id="about">
        <SectionLabel number="01">The opportunity</SectionLabel>
        <div><h2>Your everyday expertise has value. Discover a new way to put it to work.</h2><p className="offset-copy">From skilled trades to everyday hands-on commercial work, the programme gives eligible participants a way to contribute real-world work examples to AI development and earn for approved submissions.</p></div>
        <div className="metrics">{[["01","Your existing skills"],["03","Simple steps"],["100%","Voluntary participation"]].map(([n,t])=><div key={t}><span>{t}</span><strong>{n}</strong></div>)}</div>
      </section>
      <EligibleWork />
      <section className="section how" id="how"><SectionLabel number="02">How it works</SectionLabel><h2>Three steps.<br/>A new possibility.</h2><div className="steps">{steps.map(([n,t,d])=><article key={n}><span className="step-number">{n} /</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
      
      <section className="section faq" id="faq"><SectionLabel number="03">Your questions, answered</SectionLabel><div><h2>Frequently Asked Questions.</h2><p className="faq-intro">Everything you need to know about the programme, eligible work, recording requirements and getting paid before you sign up.</p>{questions.map(([q,a])=><details key={q}><summary>{q}<span><Icon direction="plus"/></span></summary><p>{a}</p></details>)}</div></section>
      <footer className="big-footer"><div className="footer-main"><h2>Make more from<br/>what you already do.</h2><p>Your everyday expertise could open up new earning opportunities.</p><Signup /></div><div className="footer-links"><Brand /><div><a href="#about">The programme</a><a href="#how">How it works</a><a href="#eligibility">Eligibility</a><a href="#faq">FAQs</a></div><a href="#top">Back to top <Icon direction="n"/></a></div><div className="footer-legal"><a href="/privacy">Privacy policy</a><a href="/cookies">Cookie policy</a><a href="/terms">Terms of use</a></div><small>© 2026 BiznesXpo. Participation is subject to eligibility and applicable terms.</small></footer>
    </main>
  );
}
