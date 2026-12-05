import { Link } from "react-router-dom";
import {
  CardSection,
  type CardSectionItem,
} from "../../components/Sections/CardSection/CardSection";

const NEW_SONGS: CardSectionItem[] = [
  {
    id: "track-2",
    title:
      "Очень длинное название трека  текста с троеточием которое обрезается и не помещается в одну строку",
    subtitle: "Известный Исполнитель",
    imageUrl: "https://picsum.photos/seed/track2/300/300",
  },
  {
    id: "track-3",
    title: "1",
    subtitle: "The Weeknd, Daft Punk",
    imageUrl: "https://picsum.photos/seed/track3/300/300",
  },
  {
    id: "track-4",
    title: "2 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-5",
    title: "3 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-6",
    title: "4 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track6/300/300",
  },
  {
    id: "track-3",
    title: "5",
    subtitle: "The Weeknd, Daft Punk",
    imageUrl: "https://picsum.photos/seed/track3/300/300",
  },
  {
    id: "track-4",
    title: "6 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-5",
    title: "7 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-6",
    title: "8 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track6/300/300",
  },
  {
    id: "track-4",
    title: "9 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-5",
    title: "10 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-6",
    title: "11 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track6/300/300",
  },
  {
    id: "track-4",
    title: "12 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-5",
    title: "13 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track4/300/300",
  },
  {
    id: "track-6",
    title: "14 Lights",
    subtitle: "The Weeknd",
    imageUrl: "https://picsum.photos/seed/track6/300/300",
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
