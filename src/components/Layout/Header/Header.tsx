import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import logo from "../../../assets/logo.png";
import { SearchInput } from "../../Search/SearchInput";

export function Header() {
  const { logout } = useAuth0();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const handleLogout = () => {
    setIsLoggingOut(true);
    logout({ logoutParams: { returnTo: window.location.origin } }).catch(() =>
      setIsLoggingOut(false),
    );
  };

  return (
    <header className="relative grid grid-cols-3 items-center gap-2 bg-linear-to-r from-cyan-300/70 to-teal-500/40 px-2 py-4 text-sm md:text-base lg:text-2xl">
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <Link to={"/"}>
          <img
            src={logo}
            alt="Vladify logo"
            className="aspect-square max-w-9 mix-blend-multiply sm:hidden"
          ></img>
          <span className="hidden font-bold sm:inline">Vladify</span>
        </Link>
        <Link
          to={"/MySongs"}
          className="max-w-8 sm:max-w-none sm:whitespace-nowrap"
        >
          My Songs
        </Link>
        <Link to={"/MyPlaylists"} className="hidden sm:inline">
          Playlists
        </Link>
        <Link to="/NewSongs">New</Link>
      </div>

      <SearchInput className="w-full max-w-80 justify-self-center" />

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
        >
          Quit
        </button>
      </div>
    </header>
  );
}
