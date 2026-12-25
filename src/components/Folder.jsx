// A folder with its first videos peeking out. It opens a little on hover.
function Folder({ item }) {
  return (
    <span className={`folder is-${item.color}`} aria-hidden="true">
      <span className="folder-back" />
      {item.videos.slice(0, 2).map((video) => (
        <img key={video.url} src={video.image} alt="" draggable="false" />
      ))}
      <span className="folder-front" />
    </span>
  );
}

export default Folder;
