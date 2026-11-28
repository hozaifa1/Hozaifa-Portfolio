/** Renders _{...} as a subscript and ^{...} as a superscript. */
export default function Rich({ text }: { text: string }) {
  const pieces = text.split(/([_^]\{[^}]*\})/);
  return (
    <>
      {pieces.map((piece, index) => {
        if (piece.startsWith('_{')) return <sub key={index}>{piece.slice(2, -1)}</sub>;
        if (piece.startsWith('^{')) return <sup key={index}>{piece.slice(2, -1)}</sup>;
        return piece;
      })}
    </>
  );
}
