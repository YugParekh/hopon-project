type Props = {
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
};

export default function EmptyState({
  title,
  message,
  actionText,
  onAction,
}: Props) {
  return (
    <div className="text-center py-20">
      <h3 className="text-xl font-semibold mb-2">
        {title}
      </h3>
      <p className="text-textSecondary mb-6">
        {message}
      </p>

      {actionText && (
        <button
          onClick={onAction}
          className="px-6 py-3 rounded-xl bg-glow text-white shadow-glow hover:scale-95 transition"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
