interface Props {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: Props) {
  return (
    <div
      role="status"
      className={`fixed right-6 bottom-6 z-20 rounded-xl bg-bg2 px-5 py-3.5 text-white transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-30"
      }`}
    >
      {message}
    </div>
  );
}
