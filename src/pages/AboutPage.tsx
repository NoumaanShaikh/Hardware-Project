import { Award, Users, Building, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function AboutPage() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.2);
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation(0.2);

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={heroRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            heroVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-[#F6F6F6] mb-6">
            About <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">HardwareHub</span>
          </h1>
          <p className="text-xl text-[#F6F6F6]/70 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for professional hardware tools and equipment since 2010.
            We provide quality products and exceptional service to professionals and DIY enthusiasts worldwide.
          </p>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { icon: Users, label: 'Happy Customers', value: '50K+', color: 'from-[#0AB6BC] to-[#045C43]' },
            { icon: Building, label: 'Products', value: '10K+', color: 'from-[#045C43] to-[#0AB6BC]' },
            { icon: Award, label: 'Industry Awards', value: '25+', color: 'from-[#0AB6BC] to-[#045C43]' },
            { icon: TrendingUp, label: 'Years Experience', value: '15+', color: 'from-[#045C43] to-[#0AB6BC]' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`bg-[#021B23] rounded-2xl p-8 border border-[#0AB6BC]/20 text-center transition-all duration-700 hover:scale-105 hover:border-[#0AB6BC]/40 ${
                statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#0AB6BC]/20 to-[#045C43]/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-[#0AB6BC]" />
              </div>
              <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                {stat.value}
              </div>
              <div className="text-sm text-[#F6F6F6]/60">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div
            className={`transition-all duration-1000 ${
              heroVisible ? 'opacity-100 translate-x-0 blur-0' : 'opacity-0 -translate-x-10 blur-sm'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Workshop"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021B23] via-transparent to-transparent"></div>
            </div>
          </div>

          <div
            className={`flex flex-col justify-center space-y-6 transition-all duration-1000 delay-300 ${
              heroVisible ? 'opacity-100 translate-x-0 blur-0' : 'opacity-0 translate-x-10 blur-sm'
            }`}
          >
            <h2 className="text-3xl font-bold text-[#F6F6F6]">Our Story</h2>
            <p className="text-[#F6F6F6]/70 leading-relaxed">
              Founded in 2010, HardwareHub started with a simple mission: to provide professionals
              and DIY enthusiasts with access to high-quality hardware tools at competitive prices.
            </p>
            <p className="text-[#F6F6F6]/70 leading-relaxed">
              Today, we've grown to serve over 50,000 satisfied customers worldwide, offering more
              than 10,000 products from the industry's leading brands. Our commitment to quality,
              customer service, and competitive pricing remains unwavering.
            </p>
            <p className="text-[#F6F6F6]/70 leading-relaxed">
              Whether you're a professional contractor or a weekend warrior, we have the tools
              and expertise to help you get the job done right.
            </p>
          </div>
        </div>

        <div
          ref={valuesRef}
          className="bg-[#021B23] rounded-3xl p-12 border border-[#0AB6BC]/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0AB6BC]/10 rounded-full blur-3xl"></div>

          <div className={`relative z-10 transition-all duration-1000 ${
            valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl font-bold text-[#F6F6F6] mb-12 text-center">Our Values</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Quality First',
                  description: 'We partner with trusted brands and rigorously test all products to ensure they meet our high standards.',
                },
                {
                  title: 'Customer Focus',
                  description: 'Your satisfaction is our priority. We provide expert advice and support at every step of your journey.',
                },
                {
                  title: 'Fair Pricing',
                  description: 'We believe quality tools should be accessible. Our competitive pricing ensures you get the best value.',
                },
              ].map((value, idx) => (
                <div
                  key={value.title}
                  className={`text-center transition-all duration-700 ${
                    valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#0AB6BC]/30">
                    <div className="w-16 h-16 rounded-full bg-[#021B23] flex items-center justify-center text-2xl font-bold text-[#0AB6BC]">
                      {idx + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#F6F6F6] mb-3">{value.title}</h3>
                  <p className="text-[#F6F6F6]/60 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
