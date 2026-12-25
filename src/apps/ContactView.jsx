import { motion } from "framer-motion";
import { contact } from "../data/profile";

const messages = [
  "Hi! I’m open to freelance projects and job opportunities.",
  "Got a project? Message me on WhatsApp.",
  "Hiring? Email works best.",
];

// A chat that Yoga starts; the visitor answers with one of the links.
export default function ContactView() {
  const links = [
    ["WhatsApp", `https://wa.me/${contact.whatsapp}`],
    ["Email", `mailto:${contact.email}`],
    ["Instagram", `https://www.instagram.com/${contact.instagram}/`],
    ["LinkedIn", contact.linkedin],
    ["CV", contact.cv],
  ].filter(([, href]) => href);
  const pop = (i) => ({
    initial: { opacity: 0, y: 14, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { type: "spring", stiffness: 420, damping: 30, delay: 0.15 + i * 0.22 },
  });

  return (
    <div className="chat">
      <h3>Let’s make something worth watching</h3>
      <div className="bubbles">
        {messages.map((text, i) => (
          <motion.p key={text} {...pop(i)}>
            {text}
          </motion.p>
        ))}
      </div>
      <ul>
        {links.map(([label, href], i) => (
          <motion.li key={label} {...pop(messages.length + i * 0.2)}>
            <a
              href={href}
              {...(href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
