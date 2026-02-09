// src/Components/UpcomingEvents/UpcomingEvents.jsx
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";

// --- MOCK DATA ---
const eventsData = [
  {
    id: 1,
    title: "Coldplay Live",
    date: "September 14",
    remaining: "3 DAYS REMAINING",
    location: "Riyadh Arena",
    time: "07:00pm - 11:00pm",
    tickets: 5,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Coldplay Live",
    date: "September 14",
    remaining: "3 DAYS REMAINING",
    location: "Riyadh Arena",
    time: "07:00pm - 11:00pm",
    tickets: 5,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Coldplay Live",
    date: "September 14",
    remaining: "3 DAYS REMAINING",
    location: "Riyadh Arena",
    time: "07:00pm - 11:00pm",
    tickets: 5,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop",
  },
];

function UpcomingEvents() {
  return (
    <section className="min-h-screen bg-white py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Upcoming Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsData.map((event) => (
            <article
              key={event.id}
              className="relative rounded-2xl overflow-hidden shadow-lg bg-white group hover:shadow-2xl transition-all duration-300"
            >
              {/* --- Image Section --- */}
              <div className="relative h-[450px] w-full">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />

                {/* Purple tint overlay  */}
                <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay" />

                {/* --- Top Left Badge --- */}
                <div className="absolute top-6 left-0 bg-white px-2 py-1 shadow-md rounded-r-lg">
                  <span className="text-[#F59E0B] text-xs text-center font-bolds">
                    {event.remaining}
                  </span>
                </div>

                {/* --- Title & Date (Top Area) --- */}
                <div className="absolute top-16 left-6 text-white z-10">
                  <h3 className="text-3xl font-bold leading-tight mb-1 drop-shadow-md">
                    {event.title}
                  </h3>
                  <p className="text-lg font-medium opacity-90 drop-shadow-sm">
                    {event.date}
                  </p>
                </div>
              </div>

              {/* --- Bottom Info Bar (Gradient) --- */}
              <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#4c5ba8] to-[#9d4edd] px-5 py-4 flex justify-between items-center z-20">
                <div className="text-white space-y-1.5">
                  {/* Location */}
                  <div className="flex items-center gap-2 text-[13px] font-medium opacity-95">
                    <HiOutlineLocationMarker size={16} />
                    <span>{event.location}</span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-2 text-[13px] font-medium opacity-95">
                    <HiOutlineClock size={16} />
                    <span>{event.time}</span>
                  </div>
                </div>

                {/* Tickets Booked Button/Badge */}
                <div className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:shadow-purple-500/30 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap transform active:scale-95">
                  {event.tickets} Tickets Booked
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default UpcomingEvents;
