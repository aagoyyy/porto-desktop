import { about } from "../data/profile";

function Welcome({ open, narrow }) {
  return (
    <div className="welcome">
      <h1>I make videos move.</h1>
      <p>
        I’m {about.name}, a video editor in Indonesia for creators and brands
        who want people to keep watching.
      </p>
      <p>
        <button type="button" className="button" onClick={() => open("contact")}>
          Work with me
        </button>
        <button type="button" className="button is-plain" onClick={() => open("about")}>
          Who is Yoga?
        </button>
      </p>
      {!narrow && (
        <p className="hint">
          Open a folder to watch my work, or press ⌘K to search. Every window
          can be moved, resized and closed.
        </p>
      )}
    </div>
  );
}

export default Welcome;
