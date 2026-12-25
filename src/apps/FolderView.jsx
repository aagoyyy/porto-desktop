import { readVideo } from "../lib/video";

function FolderView({ item, open }) {
  return (
    <div className={`folder-view${item.wide ? " is-wide" : ""}`}>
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
  );
}

export default FolderView;
