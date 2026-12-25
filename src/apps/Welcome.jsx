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
          Open a folder to watch my work, press ⌘K to search, or right-click the
          desktop for more.
        </p>
      )}
    </div>
  );
}

export default Welcome;
