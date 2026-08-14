"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

type Props = {
  pdfUrl: string;
  isMobile: boolean;
};

export default function PdfViewer(props: Props): JSX.Element {
  const { pdfUrl, isMobile } = props;
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(isMobile ? 1 : 1.6);
  const [pageWidth, setPageWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line
  // function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
  //   setNumPages(numPages);
  // }
  // eslint-disable-next-line
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const nextPage = () => {
    if (pageNumber < numPages) {
      setPageNumber((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (pageNumber > 1) {
      setPageNumber((prev) => prev - 1);
    }
  };

  const zoomIn = () => {
    setScale((prev) => prev + 0.2);
  };

  const zoomOut = () => {
    if (scale > 0.4) {
      setScale((prev) => prev - 0.2);
    }
  };

  // useEffect(() => {
  //   setPageWidth(window.innerWidth - 32);
  // }, []);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setPageWidth(containerRef.current.clientWidth);
      }
    };

    updateWidth();

    window.addEventListener("resize", updateWidth);

    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-y-auto overflow-x-hidden "
    >
      {/* Sticky Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm p-2">
        {isMobile ? (
          <div className="flex items-center justify-between px-4 ">
            <div
              className={`${
                pageNumber <= 1
                  ? "opacity-50 pointer-events-none"
                  : "pointer-cursor"
              }   w-8 h-8 bg-[#F0F0F0] rounded-sm flex justify-center items-center`}
              onClick={prevPage}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <img
                src="/icons/doc-arrow-left.svg"
                width={16}
                height={16}
                alt="previous"
                className={`${
                  pageNumber <= 1
                    ? "opacity-40 pointer-events-none grayscale"
                    : ""
                }`}
              />
            </div>

            <span className="font-medium text-[14px] ">
              Page {pageNumber} of {numPages || 0}
            </span>

            <div
              className={` ${
                pageNumber >= numPages
                  ? "opacity-50 pointer-events-none"
                  : "pointer-cursor"
              }   w-8 h-8 bg-[#F0F0F0] rounded-sm flex justify-center items-center`}
              onClick={nextPage}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <img
                src="/icons/doc-arrow-right.svg"
                width={16}
                height={16}
                alt="next"
                className={`${
                  pageNumber >= numPages
                    ? "opacity-40 pointer-events-none grayscale"
                    : ""
                }`}
              />
            </div>

            <div
              className="w-8 h-8 bg-[#F0F0F0] rounded-sm flex justify-center items-center"
              onClick={zoomOut}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <img
                src="/icons/doc-zoom-in.svg"
                width={16}
                height={16}
                alt="previous"
              />
            </div>

            <div
              className="w-8 h-8 bg-[#F0F0F0] rounded-sm flex justify-center items-center"
              onClick={zoomIn}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <img
                src="/icons/doc-zoom-out.svg"
                width={16}
                height={16}
                alt="next"
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-3 flex-wrap ">
            <button
              onClick={prevPage}
              disabled={pageNumber <= 1}
              className="px-4 py-1  bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <span className="font-medium">
              Page {pageNumber} of {numPages || 0}
            </span>

            <button
              onClick={nextPage}
              disabled={pageNumber >= numPages}
              className="px-4 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>

            <button onClick={zoomOut} className="px-4 py-1 bg-gray-200 rounded">
              Zoom Out
            </button>

            <button onClick={zoomIn} className="px-4 py-1 bg-gray-200 rounded">
              Zoom In
            </button>
          </div>
        )}
      </div>

      {/* PDF Viewer */}
      <div className="flex justify-center py-4">
        {/* eslint-disable-next-line react/jsx-no-bind */}
        <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess}>
          <Page
            pageNumber={pageNumber}
            width={isMobile ? pageWidth : undefined}
            // scale={isMobile ? undefined : scale}
            scale={scale}
            renderAnnotationLayer={false}
            renderTextLayer={false}
          />
        </Document>
      </div>
    </div>
  );
}
