import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileVideo2 } from "lucide-react";
import { trash } from "../data/profile";

function TrashView() {
  const [files, setFiles] = useState(trash);

  return (
    <div className="trash">
      <header>
        <p>{files.length ? `${files.length} things that did not make the cut` : "Trash is empty"}</p>
        {files.length > 0 && (
          <button type="button" className="button is-plain" onClick={() => setFiles([])}>
            Empty
          </button>
        )}
      </header>
      <ul>
        <AnimatePresence>
          {files.map((name, i) => (
            <motion.li
              key={name}
              exit={{ opacity: 0, x: 40, scale: 0.8 }}
              transition={{ duration: 0.25, delay: i * 0.07 }}
            >
              <FileVideo2 size={24} strokeWidth={1.6} aria-hidden="true" />
              {name}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {!files.length && (
        <motion.p
          className="trash-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Half of editing is knowing what to delete.
        </motion.p>
      )}
    </div>
  );
}

export default TrashView;
