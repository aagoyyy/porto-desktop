import { work } from "../data/work";
import { readVideo } from "../lib/video";
import Folder from "../components/Folder";

// A file browser: kinds of work at the side, their videos in the middle.
function FolderView({ item, open, swap }) {
  return (
    <div className={`finder${item.wide ? " is-wide" : ""}`}>
      <nav aria-label="Kinds of work">
        <h3>Work</h3>
        {work.map((other) => (
          <button
            type="button"
            key={other.slug}
            aria-current={other === item || undefined}
            onClick={() => other !== item && swap(`folder:${other.slug}`)}
          >
            <Folder item={other} />
            {other.title}
          </button>
        ))}
      </nav>
      <div className="files">
        <p>{item.text}</p>
        {!item.videos.length && <p>Videos are on the way.</p>}
        <ul>
          {item.videos.map((video, i) => {
            const still = video.image || readVideo(video.url).image;
            return (
              <li key={video.url}>
                <button type="button" onClick={() => open(`video:${item.slug}:${i}`)}>
                  <span className="thumb">
                    {still && <img src={still} alt="" loading="lazy" draggable="false" />}
                  </span>
                  <b>{video.title}</b>
                  {video.note && <small>{video.note}</small>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default FolderView;
