import { BRAND_ASSETS, type BrandMarkKind, type BrandMarkSurface } from "../config/brandAssets";
import "./styles/BrandMark.css";

interface BrandMarkProps {
  kind?: BrandMarkKind;
  surface?: BrandMarkSurface;
  className?: string;
  alt?: string;
}

/** Corporate logo artwork with an explicit local-surface contrast choice. */
export default function BrandMark({
  kind = "wordmark",
  surface = "theme",
  className,
  alt = "Openroot Systems",
}: BrandMarkProps): React.JSX.Element {
  const assets = kind === "wordmark" ? BRAND_ASSETS.wordmark : BRAND_ASSETS.icon;
  const isThemeAware = surface === "theme";
  const lightAsset = assets.dark;
  const darkAsset = assets.white;

  return (
    <span className={["brand-mark", `brand-mark--${kind}`, `brand-mark--surface-${surface}`, className].filter(Boolean).join(" ")}>
      {(isThemeAware || surface === "light") && (
        <img
          className="brand-mark__image brand-mark__image--light"
          src={lightAsset}
          alt={alt}
          width={kind === "wordmark" ? 2172 : 1536}
          height={kind === "wordmark" ? 724 : 1024}
          decoding="async"
          draggable={false}
        />
      )}
      {(isThemeAware || surface === "dark") && (
        <img
          className="brand-mark__image brand-mark__image--dark"
          src={darkAsset}
          alt={alt}
          width={kind === "wordmark" ? 2172 : 1536}
          height={kind === "wordmark" ? 724 : 1024}
          decoding="async"
          draggable={false}
        />
      )}
    </span>
  );
}
