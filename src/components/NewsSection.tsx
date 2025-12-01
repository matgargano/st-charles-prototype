import { Calendar, ArrowRight } from 'lucide-react';

const news = [
  {
    date: 'December 2025',
    title: 'Christmas Program & Holiday Concert',
    description: 'Join us for our annual Christmas celebration featuring performances by our talented students.',
    category: 'Events',
    image: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    date: 'November 2025',
    title: 'Fall Open House Success',
    description: 'Thank you to all families who attended our Fall Open House. We look forward to welcoming new students!',
    category: 'Admissions',
    image: 'https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    date: 'October 2025',
    title: 'STEM Fair Highlights Innovation',
    description: 'Our students showcased incredible projects demonstrating creativity and scientific thinking.',
    category: 'Academics',
    image: 'https://images.pexels.com/photos/8612990/pexels-photo-8612990.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function NewsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              St. Charles Happenings
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with the latest news and events from our school community
            </p>
          </div>
          <a
            href="#news"
            className="hidden lg:flex items-center text-st-charles-primary font-semibold hover:text-st-charles-accent transition-colors"
          >
            View All News
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <article
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-st-charles-primary text-white text-sm font-semibold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-st-charles-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-st-charles-primary font-semibold hover:text-st-charles-accent transition-colors"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center lg:hidden">
          <a
            href="#news"
            className="inline-flex items-center px-8 py-3 bg-st-charles-primary text-white rounded-full font-semibold hover:bg-st-charles-accent transition-all"
          >
            View All News
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
}
