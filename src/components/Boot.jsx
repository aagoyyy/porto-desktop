import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AppIcon from "./AppIcon";

const seen = () => {
  try {
    return sessionStorage.getItem("boot") === "seen";
  } catch {
    return true;
  }
};

// A short start-up screen, once per visit.
function Boot() {
  const reducedMotion = useReducedMotion();
  const [on, setOn] = useState(() => typeof window !== "undefined" && !seen());
  const shown = on && !reducedMotion;

  useEffect(() => {
    if (!on) return;
    try {
      sessionStorage.setItem("boot", "seen");
    } catch {
      // private mode: it simply plays again
    }
    const timer = setTimeout(() => setOn(false), 1500);
    return () => clearTimeout(timer);
  }, [on]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="boot"
          aria-hidden="true"
          onPointerDown={() => setOn(false)}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <AppIcon kind="welcome" />
          <span>
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 0.35, 0.5, 1] }}
              transition={{ duration: 1.3, times: [0, 0.3, 0.65, 1], ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Boot;
