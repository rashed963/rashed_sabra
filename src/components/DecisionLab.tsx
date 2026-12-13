import { useEffect, useRef, useState, type RefObject } from "react";
import { useLanguage } from "../features/i18n/language";
import "./decision-lab.css";

const episode = {
  changes: [-46, 89, 193, 100, 33, -12, 33],
  limits: [1, 2, 1],
};

function newRun() {
  return episode.limits.map((): number[] => []);
}

export default function DecisionLab({ startRef }: { startRef: RefObject<HTMLButtonElement> }) {
  const { copy, language } = useLanguage();
  const lab = copy.landing.lab;
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState(newRun);
  const [revealed, setRevealed] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const round = lab.rounds[step];
  const selected = answers[step] ?? [];
  const limit = episode.limits[step];
  const combined = selected.length === 2 ? lab.pairs[selected.join("") as keyof typeof lab.pairs] : "";
  const number = new Intl.NumberFormat(language, { signDisplay: "always", style: "percent" });

  useEffect(() => {
    if (step < 0) return;
    const target = revealed ? result.current : panel.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView?.({ block: "start", behavior: "instant" });
  }, [step, revealed]);

  function restart() {
    setAnswers(newRun());
    setRevealed(false);
    setStep(0);
    if (step === 0 && !revealed) {
      panel.current?.focus();
      panel.current?.scrollIntoView?.();
    }
  }

  function choose(index: number) {
    const next = selected.includes(index)
      ? selected.filter(value => value !== index)
      : limit === 1 ? [index] : [...selected, index].sort();
    setAnswers(answers.map((answer, position) => {
      if (position < step) return answer;
      return position === step ? next : [];
    }));
  }

  function previous() {
    if (revealed) setRevealed(false);
    else if (step === 0) {
      setStep(-1);
      startRef.current?.focus();
    } else {
      setStep(step - 1);
      setRevealed(true);
    }
  }

  return (
    <section className="decision" id="decision" aria-labelledby="beliefs-title">
      <div className="folio-wrap">
        <div className="lab-caption">
          <strong>{lab.title}</strong><span>{lab.episode}</span>
        </div>
        {step < 0 && <div className="lab-invite">
          <h2 id="beliefs-title">{lab.headline}</h2>
          <div><p>{lab.subtitle}</p><small>{lab.note}</small></div>
        </div>}
        <button ref={startRef} hidden={step >= 0} className="lab-primary" onClick={restart}>{lab.start}</button>
        {step >= 0 && (
          <div className="lab-panel" ref={panel} tabIndex={-1} aria-labelledby="beliefs-title">
            <div className="lab-tools">
              <small>{lab.note}</small>
              <button onClick={restart}>{lab.restart}</button>
            </div>
            <div className="lab-progress" aria-hidden="true">
              {lab.rounds.map((item, index) => <i key={item.title} data-active={index <= step} />)}
            </div>
            {round ? <>
              <h2 id="beliefs-title"><bdi>{step + 1} / {lab.rounds.length}</bdi> {round.title}</h2>
              <div className="lab-columns">
                <div>
                  {step === 1 && <p className="lab-branch">{lab.branches[answers[0][0]]}</p>}
                  <p>{round.context}</p>
                  {step === 0 && <>
                    <ul className="lab-chart">
                      {episode.changes.map((value, index) => (
                        <li key={lab.metrics[index]}>
                          <span>{lab.metrics[index]}</span>
                          <span className="lab-bar" dir="ltr" aria-hidden="true">
                            <i style={{ width: Math.abs(value) / 2.5 + "%", left: (50 + Math.min(value, 0)) / 2.5 + "%" }} />
                          </span>
                          <bdi dir="ltr">{number.format(value / 100)}</bdi>
                        </li>
                      ))}
                    </ul>
                    <blockquote>{lab.quote}</blockquote>
                  </>}
                </div>
                <div>
                  <fieldset disabled={revealed}>
                    <legend>{round.prompt}</legend>
                    {round.choices.map(([label], index) => (
                      <label key={index}>
                        <input type={limit === 1 ? "radio" : "checkbox"} name="intervention"
                          checked={selected.includes(index)}
                          disabled={limit > 1 && selected.length >= limit && !selected.includes(index)}
                          onChange={() => choose(index)} />
                        {label}
                      </label>
                    ))}
                  </fieldset>
                  {revealed && <div className="lab-result" ref={result} tabIndex={-1} role="region" aria-labelledby="result-title">
                    <h3 id="result-title">{lab.result}</h3>
                    {selected.map(index => {
                      const [, benefit, cost] = round.choices[index];
                      return <p key={index}>{benefit} {cost}</p>;
                    })}
                    {combined && <p><strong>{combined}</strong></p>}
                    {limit > 1 && <p>{lab.adoption}</p>}
                  </div>}
                </div>
              </div>
            </> : <>
              <h2 id="beliefs-title">{lab.summary}</h2>
              <div className="lab-review">
                {lab.labels.map((label, field) => (
                  <div key={label}>
                    <h3>{label}</h3>
                    <ul>{answers.map((indices, index) => (
                      <li key={index}>{indices.map(choice => lab.rounds[index].choices[choice][field]).join(" ")}</li>
                    ))}</ul>
                  </div>
                ))}
              </div>
              <article className="lab-essay">
                <h2>{lab.perspective}</h2>
                {lab.paragraphs.map(text => <p key={text}>{text}</p>)}
                <blockquote>{lab.closing}</blockquote>
              </article>
            </>}
            <div className="lab-tools">
              <button onClick={previous}>{lab.previous}</button>
              {round ? <button className="lab-primary" disabled={!selected.length} onClick={() => {
                if (revealed) setStep(step + 1);
                setRevealed(!revealed);
              }}>{!revealed ? lab.reveal : step === lab.rounds.length - 1 ? lab.finish : lab.next}</button>
              : <button className="lab-primary" onClick={restart}>{lab.restart}</button>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
