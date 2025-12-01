import { GraduationCap, Users, Clock, BookOpen, Palette, Heart } from 'lucide-react';

const facts = [
  {
    icon: GraduationCap,
    label: 'Grades Served',
    value: 'PreK-3, PreK-4, K–8',
    color: 'from-st-charles-primary to-st-charles-accent'
  },
  {
    icon: Users,
    label: 'Student Community',
    value: 'Diverse & Inclusive',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Clock,
    label: 'School Day',
    value: '8:00 AM - 2:45 PM',
    color: 'from-st-charles-secondary to-orange-600'
  },
  {
    icon: BookOpen,
    label: 'Curriculum',
    value: 'Values-Infusion',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Palette,
    label: 'Extracurriculars',
    value: 'Arts, Sports & More',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Heart,
    label: 'Faith-Based',
    value: 'Catholic Education',
    color: 'from-pink-500 to-pink-600'
  }
];

export default function AtAGlance() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            St. Charles School At A Glance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes St. Charles School a nurturing environment for spiritual,
            academic, and physical growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${fact.color} flex items-center justify-center mb-6 shadow-md`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {fact.label}
                </h3>
                <p className="text-2xl font-bold text-gray-700">
                  {fact.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                3K & UPK Programs Available
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                St. Charles School offers comprehensive early childhood education programs,
                including 3K and Universal Pre-Kindergarten (UPK), providing a strong foundation
                for your child's educational journey. Our programs combine academic readiness
                with social-emotional development in a faith-filled environment.
              </p>
              <a
                href="#admissions"
                className="inline-flex items-center px-6 py-3 bg-st-charles-primary text-white rounded-full font-semibold hover:bg-st-charles-accent transition-all shadow-md hover:shadow-lg"
              >
                Learn About Early Childhood Programs
              </a>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-orange-100 rounded-xl p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-st-charles-primary mb-2">PreK-8</div>
                <p className="text-xl text-gray-700 font-semibold">Comprehensive Education</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
