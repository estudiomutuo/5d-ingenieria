// Convierte "texto **destacado** texto" en <strong>, sin HTML en los mensajes
export default function RichText({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, index) =>
      index % 2 ? (
        <strong key={index} className="font-semibold text-night">
          {part}
        </strong>
      ) : (
        part
      ),
    );
}
