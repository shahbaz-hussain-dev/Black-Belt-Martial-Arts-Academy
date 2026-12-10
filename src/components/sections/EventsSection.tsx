"use client";

import { motion } from "framer-motion";

export default function EventsSection() {
  const events = [
    {
      id: 1,
      title: "Monthly Tournament",
      date: "Every 2nd Saturday",
      description: "Local belt promotion tournaments for all levels",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "Kids Summer Camp",
      date: "June - July",
      description: "Fun intensive training camp for kids aged 5-12",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop&q=80",
    },
    {
      id: 3,
      title: "Master Class",
      date: "Every Friday Evening",
      description: "Advanced techniques with international instructors",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&q=80",
    },
    {
      id: 4,
      title: "Charity Sparring",
      date: "Last Sunday Monthly",
      description: "Friendly sparring event supporting community",
      image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop",
    },
  ];

  return (
    <section className="py-20 bg-warm-cream">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-black mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-neutral-mediumGray max-w-2xl mx-auto">
            Join us for exciting tournaments, training camps, and community events
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-60 overflow-hidden bg-gray-200">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300" />
              </div>
              <div className="p-8">
                <div className="text-sm text-primary-gold font-semibold mb-3">
                  {event.date}
                </div>
                <h3 className="text-2xl font-bold text-primary-black mb-4">
                  {event.title}
                </h3>
                <p className="text-neutral-mediumGray text-base leading-relaxed mb-6">
                  {event.description}
                </p>
                <button className="w-full bg-primary-gold text-primary-black font-semibold py-3 rounded-md hover:bg-primary-red hover:text-white transition-all duration-300 text-base">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
