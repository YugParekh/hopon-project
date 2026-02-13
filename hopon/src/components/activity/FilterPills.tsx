const categories = [
  "All",
  "Outdoor",
  "Social",
  "Creative",
  "Fitness",
  "Tech",
];

export default function FilterPills() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white hover:bg-white/10 transition whitespace-nowrap"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

