import Image from "next/image";
import Link from "next/link";

export interface ButtonWithoutFillColorProps {
  label: string;
  href?: string;
  className?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  dataCy?: string;
  iconPosition?: "left" | "right";
}

export default function ButtonWithoutFillColor({
  label,
  href,
  className = "",
  imageSrc,
  imageAlt,
  onClick,
  onKeyDown,
  imageWidth = 16,
  imageHeight = 16,
  disabled = false,
  dataCy,
  iconPosition = "left",
}: ButtonWithoutFillColorProps): JSX.Element {
  const buttonProps = {
    className: `${className} flex items-center gap-1.5 ${
      disabled ? "opacity-50 pointer-events-none" : ""
    }`,
    onClick: onClick as React.MouseEventHandler<HTMLButtonElement>,
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.(e as any);
      }
      onKeyDown?.(e);
    },
    disabled,
    "data-cy": !href ? dataCy : undefined,
  };

  const content = (
    <button type="button" {...buttonProps} data-cy={dataCy}>
      {iconPosition === "left" && imageSrc && imageAlt && (
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
        />
      )}
      {label && <div className="leading-[150%]">{label}</div>}
      {iconPosition === "right" && imageSrc && imageAlt && (
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
        />
      )}
    </button>
  );

  // If `href` is provided, render a `Link`, otherwise just render a `div`
  if (href) {
    return (
      <Link
        href={href}
        className={`${className} flex items-center gap-1.5`}
        data-cy={dataCy}
      >
        {content}
      </Link>
    );
  }

  return content;
}
