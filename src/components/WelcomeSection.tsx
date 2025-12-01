import { Quote } from 'lucide-react';

export default function WelcomeSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <span className="text-st-charles-secondary font-semibold text-sm uppercase tracking-wide">
                Welcome to Our School
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
                A Message from Our Principal
              </h2>
            </div>

            <div className="relative">
              <Quote className="absolute -top-4 -left-4 w-12 h-12 text-blue-200" />
              <div className="relative bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8 shadow-lg">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Welcome to St. Charles School! We are honored to partner with you in
                  nurturing your child's spiritual, academic, and personal growth. At St. Charles,
                  we believe in educating the whole child, fostering an environment
                  where faith, knowledge, and character development go hand in hand.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our dedicated faculty and staff are committed to providing a safe, supportive,
                  and challenging learning environment where every student can thrive. We embrace
                  our Catholic identity and welcome families from all backgrounds who share our
                  values of respect, compassion, and excellence.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  I invite you to visit our campus, meet our community, and experience the
                  St. Charles difference firsthand. Together, we prepare our students not
                  only for academic success but for lives of purpose and service.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-300">
                  <p className="text-gray-600">JC Kiernan, Principal</p>
                  
                  <p className="text-gray-600">St. Charles School</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gradient-to-br from-st-charles-primary to-st-charles-accent rounded-2xl shadow-2xl p-8 lg:p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-xl mb-8 leading-relaxed italic">
                "Faith, Academic Excellence, and Community"
              </p>
              <p className="text-lg mb-6 leading-relaxed">
                <span className="font-semibold">Nurturing Young Minds in Catholic Faith and Values</span>
              </p>
              <div className="space-y-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-2">Values-Infusion Curriculum</h4>
                  <p className="text-blue-100">
                    Deeply rooted in Catholicism, our curriculum integrates faith and values
                    across all subject areas, preparing students for lifelong spiritual growth.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-2">Educating the Total Child</h4>
                  <p className="text-blue-100">
                    We nurture the spiritual, academic, and physical development of every child,
                    ensuring they are prepared for success in high school, college, and beyond.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h4 className="font-bold text-xl mb-2">Citizens of Tomorrow</h4>
                  <p className="text-blue-100">
                    Our graduates are equipped to thrive as compassionate, ethical citizens
                    in an ever-changing world.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
