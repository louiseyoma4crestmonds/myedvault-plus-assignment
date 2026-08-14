import Image from "next/image";
import styles from "./PaginationControls.module.css";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  centerOnMobile?: boolean;
  prevIcon?: string;
  nextIcon?: string;
}

export default function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  centerOnMobile = false,
  prevIcon = "/icons/chevron-left.svg",
  nextIcon = "/icons/chevron-right.svg",
}: PaginationControlsProps): JSX.Element {
  const allPages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const getVisiblePages = () => {
    const pages = [];
    pages.push(currentPage);

    if (currentPage < totalPages) pages.push(currentPage + 1);
    if (currentPage + 1 < totalPages) pages.push("...");
    if (!pages.includes(totalPages)) pages.push(totalPages);

    return pages;
  };

  return (
    <div
      className={`${styles.style13} ${centerOnMobile ? styles.style20 : ""}`}
    >
      <button
        className={styles.style14}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <div className={styles.style15}>
          <Image
            layout="fill"
            objectFit="contain"
            alt="Previous page"
            src={prevIcon}
          />
        </div>
      </button>

      {getVisiblePages().map((page) =>
        page === "..." ? (
          <span
            key={`ellipsis-${currentPage}-${page}-${allPages.length}`}
            className={styles.style16}
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`${styles.style17} ${
              currentPage === page ? styles.style18 : styles.style19
            }`}
            onClick={() => onPageChange(page as number)}
          >
            {page}
          </button>
        )
      )}

      <button
        className={styles.style14}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <div className={styles.style15}>
          <Image
            layout="fill"
            objectFit="contain"
            alt="Next page"
            src={nextIcon}
          />
        </div>
      </button>
    </div>
  );
}
