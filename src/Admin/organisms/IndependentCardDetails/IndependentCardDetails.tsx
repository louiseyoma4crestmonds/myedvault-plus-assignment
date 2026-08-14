import { CardElement } from "@stripe/react-stripe-js";

const CARD_ELEMENT_OPTIONS = {
  hidePostalCode: true,
  style: {
    base: {
      color: "#919191",
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#919191",
      },
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a",
    },
  },
};

function IndependentCardDetails() {
  return (
    <div className="space-y-2.5">
      <div className="text-base font-normal text-crest-black500">
        Card details
      </div>
      <div className="flex place-content-center border border-crest-gray100 rounded-lg h-16 px-2">
        <div className="self-center w-full  ">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </div>
    </div>
  );
}

export default IndependentCardDetails;
