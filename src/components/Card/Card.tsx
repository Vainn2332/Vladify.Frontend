import { Link } from "react-router";
import "./Card.css";
import { CoverImage } from "../CoverImage/CoverImage";

export interface CardProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  linkUrl?: string;
  onClick?: () => void;
}

export function Card({
  title,
  subtitle,
  imageUrl,
  fallbackImageUrl,
  linkUrl,
  onClick,
}: CardProps) {
  const content = (
    <>
      <CoverImage
        alt="card image"
        url={imageUrl}
        fallbackUrl={fallbackImageUrl}
        className="mb-2 w-full sm:w-full"
      />
      <p className="card__title">{title}</p>
      {subtitle && <p className="card__subtitle">{subtitle}</p>}
    </>
  );

  if (onClick) {
    return (
      <button type="button" className="card text-left" onClick={onClick}>
        {content}
      </button>
    );
  }

  if (linkUrl) {
    return (
      <Link to={linkUrl} className="card">
        {content}
      </Link>
    );
  }

  return <div className="card">{content}</div>;
}
