import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactPage() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#F6F6F6] mb-4">
            Contact <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-lg text-[#F6F6F6]/60">We'd love to hear from you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder="Your Name" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-sm text-[#F6F6F6]" />
                <input placeholder="Email Address" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-sm text-[#F6F6F6]" />
              </div>
              <input placeholder="Subject" className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-sm text-[#F6F6F6]" />
              <textarea placeholder="Message" rows={6} className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-sm text-[#F6F6F6]"></textarea>
              <button type="button" className="px-6 py-3 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg">Send Message</button>
            </form>
          </div>
          <div className="space-y-4">
            <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 flex items-start space-x-3">
              <Mail className="w-5 h-5 text-[#0AB6BC] mt-1" />
              <div>
                <div className="text-[#F6F6F6] font-semibold">Email</div>
                <div className="text-[#F6F6F6]/60">support@hardwarehub.com</div>
              </div>
            </div>
            <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 flex items-start space-x-3">
              <Phone className="w-5 h-5 text-[#0AB6BC] mt-1" />
              <div>
                <div className="text-[#F6F6F6] font-semibold">Phone</div>
                <div className="text-[#F6F6F6]/60">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-[#0AB6BC] mt-1" />
              <div>
                <div className="text-[#F6F6F6] font-semibold">Address</div>
                <div className="text-[#F6F6F6]/60">123 Tool St, Suite 100, Build City</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



