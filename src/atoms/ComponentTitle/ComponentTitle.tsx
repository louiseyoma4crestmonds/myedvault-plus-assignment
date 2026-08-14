interface ComponentTitleProps {
  title: string;
}

export default function ComponentTitle({
  title,
}: ComponentTitleProps): JSX.Element {
  return (
    <div className="justify-start text-neutral-800 text-base font-bold">
      {title}
    </div>
  );
}
