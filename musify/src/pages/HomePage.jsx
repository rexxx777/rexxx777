import HeroCard from "../components/HeroCard";
import SongRow from "../components/SongRow";
import Label from "../components/Label";

export default function HomePage({ songs, active, playing, onPlay }) {
  const top5 = [...songs]
    .sort((a, b) => parseFloat(b.plays) - parseFloat(a.plays))
    .slice(0, 5);

  return (
    <div>
      {/* Featured */}
      <div style={{ marginBottom: 36 }}>
        <Label>Featured</Label>
        <div style={{
          display: "flex", gap: 12,
          overflowX: "auto", paddingBottom: 6, scrollbarWidth: "none",
        }}>
          {songs.slice(0, 6).map((s, i) => (
            <HeroCard key={s.id} song={s} idx={i} onPlay={onPlay} />
          ))}
        </div>
      </div>

      {/* Trending */}
      <div style={{ marginBottom: 36 }}>
        <Label>Trending</Label>
        {top5.map((s, i) => (
          <SongRow key={s.id} song={s} idx={i} active={active} playing={playing} onPlay={onPlay} />
        ))}
      </div>

      {/* All tracks */}
      <div>
        <Label>All tracks</Label>
        {songs.map((s, i) => (
          <SongRow key={s.id} song={s} idx={i} active={active} playing={playing} onPlay={onPlay} />
        ))}
      </div>
    </div>
  );
}
