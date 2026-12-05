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
  {
    id: "glass-house",
    title: "Glass House",
    subtitle: "Aurora Lane",
    imageUrl: "https://picsum.photos/seed/glass-house/300/300",
  },
  {
    id: "letniy-dozhd",
    title: "Летний дождь",
    subtitle: "Мумий Тролль",
    imageUrl: "https://picsum.photos/seed/letniy-dozhd/300/300",
  },
  {
    id: "static-bloom",
    title: "Static Bloom",
    subtitle: "The Paper Kites",
    imageUrl: "https://picsum.photos/seed/static-bloom/300/300",
  },
  {
    id: "severny-veter",
    title: "Северный ветер",
    subtitle: "Сплин",
    imageUrl: "https://picsum.photos/seed/severny-veter/300/300",
  },
  {
    id: "low-tide",
    title: "Low Tide",
    subtitle: "Bon Iver",
    imageUrl: "https://picsum.photos/seed/low-tide/300/300",
  },
  {
    id: "ya",
    title: "Я",
    imageUrl: "https://picsum.photos/seed/ya/300/300",
  },
  {
    id: "paper-planes",
    title: "Paper Planes",
    subtitle: "M.I.A.",
    imageUrl: "https://picsum.photos/seed/paper-planes/300/300",
  },
  {
    id: "tishina-v-efire",
    title: "Тишина в эфире",
    subtitle: "Дельфин",
    imageUrl: "https://picsum.photos/seed/tishina-v-efire/300/300",
  },
  {
    id: "golden-hour",
    title: "Golden Hour",
    subtitle: "JVKE",
    imageUrl: "https://picsum.photos/seed/golden-hour/300/300",
  },
  {
    id: "polaroid",
    title: "Polaroid",
    subtitle: "Imagine Dragons",
    imageUrl: "https://picsum.photos/seed/polaroid/300/300",
  },
  {
    id: "tancuy-poka-molodoy",
    title: "Танцуй, пока молодой",
    subtitle: "Валентин Стрыкало, Ляпис Трубецкой",
    imageUrl: "https://picsum.photos/seed/tancuy-poka-molodoy/300/300",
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
