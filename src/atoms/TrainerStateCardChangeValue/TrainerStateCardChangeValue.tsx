type Props = {
  change: string;
};

export default function TrainerStateCardChangeValue({
  change,
}: Props): JSX.Element {
  return <div className="relative">{change}</div>;
}
