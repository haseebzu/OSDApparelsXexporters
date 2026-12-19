import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { SectionIntro } from "@/components/shared/SectionIntro";

export function ProductDeepIntro({ content }) {
  return <section className="section deep-intro"><div className="container"><p className="deep-intro__lead">{content.intro}</p></div></section>;
}

export function ProductDeepSpecs({ content }) {
  return <section className="section product-options" id="manufacturing-options"><div className="container"><header className="product-options__heading"><div><p className="section-eyebrow">SPECIFICATIONS</p><h2>{content.specsTitle}</h2><p>{content.specsText}</p></div><strong>MOQ 30 / style</strong></header><Reveal className="product-options__specs"><table><tbody>{content.specs.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></Reveal></div></section>;
}

export function ProductDeepSafety({ content }) {
  return <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Child safety" title={content.safetyTitle} text={content.safetyText} /><div className="cards-grid">{content.safety.map(([title, text]) => <Reveal className="detail-card" key={title}><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>;
}

export function ProductDeepFactoryAndSteps({ content }) {
  return <>
    <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Own factory" title={content.factoryTitle} text={content.factoryText} /><p className="section-text">{content.factoryBody}</p></div></section>
    <section className="section"><div className="container"><SectionIntro eyebrow="Ordering" title={content.stepsTitle} text="Five steps from your first brief to delivery." /><ol className="deep-steps">{content.steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol><p className="deep-steps__cta"><Link className="button button--gold" href="/quote">{content.ctaLabel}</Link></p></div></section>
  </>;
}

export function ProductDeepQuestions({ content }) {
  return <section className="section section--soft"><div className="container"><SectionIntro eyebrow="Buyer questions" title={content.questionsTitle} /><div className="deep-questions">{content.questions.map(([question, answer]) => <div className="deep-questions__item" key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div></div></section>;
}
