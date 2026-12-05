interface Props {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: Props) {
  return (
    <div className={visible ? "toast show" : "toast"} role="status">
      {message}
    </div>
  );
}