import { Heart, Users, Sparkles, Trophy } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Faith & Values',
    description: 'Our Catholic identity guides everything we do, fostering spiritual growth and moral development in a welcoming environment for all families.',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Users,
    title: 'Inclusive Community',
    description: 'We celebrate diversity and create a nurturing space where every child feels valued, respected, and empowered to reach their full potential.',
    color: 'from-st-charles-primary to-st-charles-accent'
  },
  {
    icon: Sparkles,
    title: 'Enrichment Programs',
    description: 'From arts and music to technology and sports, our extensive extracurricular offerings ensure every student discovers their passions.',
    color: 'from-st-charles-secondary to-yellow-500'
  },
  {
    icon: Trophy,
    title: 'Excellence & Achievement',
    description: 'We challenge students to excel academically while developing critical thinking, creativity, and leadership skills for lifelong success.',
    color: 'from-green-500 to-emerald-500'
  }
];

export default function CommunitySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Community & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            St. Charles School is more than an institution. We are a vibrant community
            united by shared values, celebrating diversity, and committed to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 shadow-md`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-st-charles-primary to-st-charles-accent rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                After-School Programs & Activities
              </h3>
              <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                Our comprehensive after-school programs extend learning beyond the classroom,
                offering students opportunities to explore interests, develop new skills, and
                build lasting friendships in a safe, supervised environment.
              </p>
              <ul className="space-y-3 mb-8">
                {['Sports & Athletics', 'Arts & Music', 'STEM Clubs', 'Academic Support', 'Faith Formation'].map((item) => (
                  <li key={item} className="flex items-center text-white">
                    <div className="w-2 h-2 bg-st-charles-secondary rounded-full mr-3" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#activities"
                className="inline-flex items-center justify-center px-8 py-4 bg-st-charles-secondary text-white rounded-full font-semibold hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl"
              >
                Explore All Activities
              </a>
            </div>
            <div className="bg-gradient-to-br from-st-charles-secondary to-orange-600 p-12 lg:p-16 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl font-bold text-white mb-4">50+</div>
                <p className="text-2xl text-white font-semibold">Programs & Activities</p>
                <p className="text-orange-100 mt-2">Available to all students</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
