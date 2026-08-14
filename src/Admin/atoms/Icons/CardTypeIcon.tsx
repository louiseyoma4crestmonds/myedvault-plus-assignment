import Image from "next/image";
import visa from "public/icons/cards/visa.png";
import master from "public/icons/cards/Mastercard.png";
import maestro from "public/icons/cards/maestro.png";

type CardTypeProps = {
  type: string;
};

function CardTypeIcon(props: CardTypeProps) {
  const { type = "master" } = props;
  return (
    <div>
      {type.toLowerCase() === "master" ? (
        <div className="bg-white shadow-md p-2 rounded-lg">
          <Image src={master} width={40} height={20} alt="master" />
        </div>
      ) : type.toLowerCase() === "visa" ? (
        <div className="bg-white shadow-md p-2 rounded-lg">
          <Image src={visa} width={40} height={20} alt="visa" />
        </div>
      ) : type.toLowerCase() === "maestro" ? (
        <div className="bg-white shadow-md p-2 rounded-lg">
          <Image src={maestro} width={40} height={20} alt="maestro" />
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default CardTypeIcon;
