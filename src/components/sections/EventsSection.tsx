const events = [
  {
    id: 1,
    title: "Monthly Tournament",
    date: "Every 2nd Saturday",
    description: "Local belt promotion tournaments for all levels.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Kids Summer Camp",
    date: "June - July",
    description: "Fun intensive training camp for kids aged 5-12.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Master Class",
    date: "Every Friday Evening",
    description: "Advanced techniques with international instructors.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Charity Sparring",
    date: "Last Sunday Monthly",
    description: "Friendly sparring event supporting the community.",
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop",
  },
];

export default function EventsSection() {
  return (
    <section id="upcoming-events" className="bg-warm-cream py-8 md:py-10" aria-labelledby="events-heading">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-6 text-center md:mb-8">
          <h2 id="events-heading" className="mb-1 text-3xl font-bold text-primary-black md:text-4xl">
            Upcoming Events
          </h2>
          <p className="text-base text-neutral-mediumGray">
            Join us for exciting tournaments, training camps, and community events
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <article key={event.id} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-lg">
              <div className="relative h-32 overflow-hidden sm:h-36 lg:h-[clamp(120px,22vh,210px)]">
                <img src={event.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="mb-1 text-sm font-semibold text-[#a47b09]">{event.date}</p>
                <h3 className="mb-2 text-xl font-bold text-primary-black">{event.title}</h3>
                <p className="mb-4 flex-1 text-base leading-relaxed text-neutral-mediumGray">{event.description}</p>
                <a href={`/contact?event=${encodeURIComponent(event.title)}`} className="rounded-lg bg-primary-gold px-4 py-2.5 text-center text-base font-semibold text-primary-black transition-colors hover:bg-[#c39d28]">
                  Learn More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
