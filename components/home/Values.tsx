const VALUES = [
  {
    icon: "🏔️",
    title: "Territoire",
    text: "Mettre en valeur la richesse du Valais et de ses événements.",
  },
  {
    icon: "❤️",
    title: "Fidélité",
    text: "Récompenser celles et ceux qui soutiennent les courses locales.",
  },
  {
    icon: "🤝",
    title: "Communauté",
    text: "Créer une dynamique durable entre coureurs et organisateurs.",
  },
];

export default function Values() {
  return (
    <section className="mx-auto grid max-w-7xl md:grid-cols-3">
      {VALUES.map((v) => (
        <div key={v.title} className="p-12">
          <div aria-hidden className="mb-4 text-5xl">{v.icon}</div>
          <h3 className="mb-4 text-2xl font-bold">{v.title}</h3>
          <p className="text-gray-400">{v.text}</p>
        </div>
      ))}
    </section>
  );
}
