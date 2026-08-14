import ReactDOM from "react-dom";
import { useEffect, useState } from "react";
import Backdrop from "src/SharedComponents/atoms/Backdrop";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Button from "@/admin/atoms/Button";
import ButtonText from "@/sharedComponents/atoms/ButtonText";

type StripeErrorModalProps = {
  isOpen: boolean;
  message: string;
  onClose: () => void;
};

function StripeErrorModal({ isOpen, message, onClose }: StripeErrorModalProps) {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  if (!isOpen) return null;

  const content: any = (
    <>
      <Backdrop />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        role="button"
        tabIndex={0}
        onKeyDown={onClose}
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md mx-4 relative"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-full">
              <WarningSign variant="red" />
            </div>

            <div className="text-center">
              <h2 className="text-xl font-bold text-red-600 mb-2">Oops</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{message}</p>
            </div>

            <div className="w-full py-4">
              <div className="w-full border border-dashed" />
            </div>

            <div className="flex gap-x-4 place-content-center w-full">
              <div
                className="w-full"
                role="button"
                tabIndex={0}
                onClick={() => {
                  if ((window as any).Tawk_API) {
                    (window as any).Tawk_API.showWidget();
                    (window as any).Tawk_API.maximize();
                  }
                }}
                onKeyDown={() => {
                  if ((window as any).Tawk_API) {
                    (window as any).Tawk_API.showWidget();
                    (window as any).Tawk_API.maximize();
                  }
                }}
              >
                <Button width="full" variant="secondaryBlack500">
                  <ButtonText>Contact Support</ButtonText>{" "}
                </Button>
              </div>

              <div
                className="w-full"
                role="button"
                tabIndex={0}
                onKeyDown={onClose}
                onClick={onClose}
              >
                <Button width="full" variant="primaryRed500">
                  <ButtonText>Try Again</ButtonText>
                </Button>
              </div>
              {/*
              <button
                type="button"
                onClick={onClose}
                className="mt-2 w-full py-2 px-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
              >
                Try again
              </button>
              */}
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (isBrowser) {
    return ReactDOM.createPortal(
      content,
      document.getElementById("modalSlot") as Element
    );
  }

  return null;
}

export default StripeErrorModal;
