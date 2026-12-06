import { Link } from "react-router-dom";
import {
  CardSection,
  type CardSectionItem,
} from "../../components/Sections/CardSection/CardSection";

const NEW_SONGS: CardSectionItem[] = [
  {
    id: "long-title",
    title:
      "Очень длинное название трека, которое обрезается и не помещается в одну строку",
    subtitle: "Известный Исполнитель",
    imageUrl: "https://picsum.photos/seed/long-title/300/300",
  },
  {
    id: "nochnoy-gorod",
    title: "Полуночный город",
    subtitle: "Ночные Собаки",
    imageUrl: "https://picsum.photos/seed/nochnoy-gorod/300/300",
  },
  {
    id: "midnight-drive",
    title: "Midnight Drive",
    subtitle: "Neon Waves",
    imageUrl: "https://picsum.photos/seed/midnight-drive/300/300",
  },
  {
    id: "kilometry",
    title: "Километры",
    subtitle: "Земфира",
    imageUrl: "https://picsum.photos/seed/kilometry/300/300",
  },
];
const PLAYLISTS: CardSectionItem[] = [
  {
    id: "playlist-1",
    title: "Chill Vibes",
    subtitle: "Relaxing tunes for your day",
    imageUrl: "https://picsum.photos/seed/playlist1/300/300",
  },
  {
    id: "playlist-2",
    title: "Workout Hits",
    subtitle: "Get pumped with these tracks",
    imageUrl: "https://picsum.photos/seed/playlist2/300/300",
  },
];

export function HomePage() {
  return (
    <>
      <CardSection
        title="New Songs"
        items={NEW_SONGS}
        linkTemplate={(item) => `/tracks/${item.id}`}
        action={<Link to="/NewSongs">See all</Link>}
      />

      <CardSection
        title="My Playlists"
        items={PLAYLISTS}
        linkTemplate={(item) => `/tracks/${item.id}`}
      />
    </>
  );
}
