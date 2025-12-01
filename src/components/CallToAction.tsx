import { Calendar, Phone, DollarSign, Mail } from 'lucide-react';

const actions = [
  {
    icon: Calendar,
    title: 'Schedule a Tour',
    description: 'Visit our campus and experience St. Charles firsthand',
    buttonText: 'Book Your Visit',
    color: 'from-st-charles-primary to-st-charles-accent',
    hoverColor: 'hover:from-st-charles-accent hover:to-blue-900'
  },
  {
    icon: Mail,
    title: 'Apply Now',
    description: 'Start your child\'s journey with us today',
    buttonText: 'Begin Application',
    color: 'from-st-charles-secondary to-orange-600',
    hoverColor: 'hover:from-orange-600 hover:to-orange-700'
  },
  {
    icon: Phone,
    title: 'Contact Us',
    description: 'Have questions? We\'re here to help',
    buttonText: 'Get In Touch',
    color: 'from-green-500 to-green-600',
    hoverColor: 'hover:from-green-600 hover:to-green-700'
  },
  {
    icon: DollarSign,
    title: 'Support Our School',
    description: 'Help us continue our mission of excellence',
    buttonText: 'Make a Donation',
    color: 'from-red-500 to-red-600',
    hoverColor: 'hover:from-red-600 hover:to-red-700'
  }
];

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-st-charles-accent to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Take the Next Step
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Join the St. Charles School family and give your child an exceptional education
            rooted in faith, values, and academic excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {action.title}
                </h3>
                <p className="text-blue-200 mb-6 text-sm leading-relaxed">
                  {action.description}
                </p>
                <a
                  href="#"
                  className={`inline-block w-full text-center px-6 py-3 bg-gradient-to-r ${action.color} rounded-full font-semibold ${action.hoverColor} transition-all shadow-md hover:shadow-lg`}
                >
                  {action.buttonText}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
