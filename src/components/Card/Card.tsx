import { Link } from "react-router";
import "./Card.css";
import { CoverImage } from "../CoverImage/CoverImage";

export interface CardProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  linkUrl?: string;
  onClick?: () => void;
}

interface CardWrapperProps {
  children: React.ReactNode;
  linkUrl?: string;
  onClick?: () => void;
}

function CardWrapper({ children, linkUrl, onClick }: CardWrapperProps) {
  return onClick ? (
    <button type="button" className="card text-left" onClick={onClick}>
      {children}
    </button>
  ) : linkUrl ? (
    <Link to={linkUrl} className="card">
      {children}
    </Link>
  ) : (
    children
  );
}

export function Card({
  title,
  subtitle,
  imageUrl,
  linkUrl,
  onClick,
}: CardProps) {
  return (
    <CardWrapper linkUrl={linkUrl} onClick={onClick}>
      <CoverImage
        alt="card image"
        url={imageUrl}
        className="mb-2 w-full sm:w-full"
      />
      <p className="card__title">{title}</p>
      {subtitle && <p className="card__subtitle">{subtitle}</p>}
    </CardWrapper>
  );
}
