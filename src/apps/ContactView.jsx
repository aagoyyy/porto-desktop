import { contact } from "../data/profile";

export default function ContactView() {
  const links = [
    ["WhatsApp", `https://wa.me/${contact.whatsapp}`, "mint"],
    ["Email", `mailto:${contact.email}`, "lemon"],
    ["Instagram", `https://www.instagram.com/${contact.instagram}/`, "pink"],
    ["LinkedIn", contact.linkedin, "sky"],
    ["CV", contact.cv, "lemon"],
  ].filter(([, href]) => href);

  return (
    <div className="contact-view">
      <h3>Let’s make something worth watching</h3>
      <p>
        I’m open to freelance projects and job opportunities. Got a project?
        Message me on WhatsApp. Hiring? Email works best.
      </p>
      <ul>
        {links.map(([label, href, color]) => (
          <li key={label}>
            <a
              className={`is-${color}`}
              href={href}
              {...(href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
