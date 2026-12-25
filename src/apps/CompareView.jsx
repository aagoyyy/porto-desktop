import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { compare } from "../data/profile";

// Drag the line to see a frame before and after the edit.
function CompareView() {
  const [at, setAt] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frame = useRef(null);
  const set = (value) => setAt(Math.max(0, Math.min(100, value)));
  const move = (event) => {
    const box = frame.current.getBoundingClientRect();
    set(((event.clientX - box.left) / box.width) * 100);
  };

  return (
    <div className={`compare${compare.isSample ? " is-sample" : ""}`}>
      <div
        className="compare-frame"
        ref={frame}
        style={{ "--at": `${at}%` }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
          move(event);
        }}
        onPointerMove={(event) => dragging && move(event)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <img className="before" src={compare.before} alt="The frame before editing" draggable="false" />
        <img className="after" src={compare.after} alt="The same frame after editing" draggable="false" />
        <span className="tag">Before</span>
        <span className="tag is-right">After</span>
        <div
          className="compare-handle"
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(at)}
          onKeyDown={(event) => {
            const step = { ArrowRight: 5, ArrowLeft: -5 }[event.key];
            if (!step) return;
            event.preventDefault();
            set(at + step);
          }}
        >
          <ChevronsLeftRight aria-hidden="true" />
        </div>
      </div>
      <p>
        Drag the line to see what colour and contrast do to the same shot.
        {compare.isSample && " This one is a sample."}
      </p>
    </div>
  );
}

export default CompareView;
