type Props = { text: string };

export const LineSplitText = ({ text }: Props) => {
  return (
    <div className="introduce overflWow-hidden max-w-45 block text-wrap uppercase tracking-wider md:max-w-60 md:text-xl">
      {text}
    </div>
  );
};
