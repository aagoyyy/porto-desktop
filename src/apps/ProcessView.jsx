import { useState } from "react";
import { Check } from "lucide-react";
import { steps } from "../data/profile";

// A to-do list; ticking a step opens the next one.
function ProcessView() {
  const [current, setCurrent] = useState(0);

  return (
    <div className="process-view">
      <h3>From raw files to finished video</h3>
      <ol>
        {steps.map((step, i) => (
          <li key={step.title} className={i < current ? "is-done" : i === current ? "is-now" : ""}>
            <button
              type="button"
              aria-expanded={i === current}
              onClick={() => setCurrent(i === current ? i + 1 : i)}
            >
              <span className="tick">{i < current && <Check size={18} strokeWidth={3} />}</span>
              {step.title}
            </button>
            <div>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {current === steps.length && <p className="process-end">Done. Your video is ready to post.</p>}
    </div>
  );
}

export default ProcessView;
