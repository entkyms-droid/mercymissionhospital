import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Heart, 
  Stethoscope, 
  Baby, 
  Activity, 
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Services />
      <Stats />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="https://lh3.googleusercontent.com/d/1kVY81uuVCJDXjU6BviZ5yxYPPAgsRWsY" 
              alt="Mercy Mission Logo" 
              className="h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Mercy <span className="text-blue-800">Mission</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-blue-800 transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="bg-blue-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-900 transition-all shadow-md shadow-blue-800/10">
                Emergency: 0722 000000
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-2"
        >
          {['Home', 'About', 'Services', 'Doctors', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-800"
            >
              {item}
            </a>
          ))}
          <div className="pt-4 px-3">
            <button className="w-full bg-blue-800 text-white px-4 py-3 rounded-xl font-bold">
              Call Emergency
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-blue-50/50 rounded-l-[100px] hidden lg:block" />
      <div className="absolute top-1/4 left-0 -z-10 w-24 h-24 bg-blue-200/20 rounded-full blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" />
              Trusted Healthcare in Baringo
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6">
              Compassionate <span className="text-blue-800 underline decoration-blue-200 underline-offset-8">Care</span> for Your Family
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
              Experience world-class medical services at Mercy Mission Hospital Eldama Ravine. We are dedicated to providing holistic and high-quality healthcare with a touch of mercy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-800 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-blue-900 transition-all shadow-xl shadow-blue-800/20 flex items-center justify-center gap-2">
                Book Appointment <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                Our Services
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/doc${i}/100/100`}
                    alt="Doctor"
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">20+ Expert Doctors</p>
                <p className="text-xs text-gray-500">Available 24/7 for you</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative mt-20 lg:mt-0"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/d/1jlTgXUBvcxhdjOW51NPrLu3LhXPh3HpV"
                alt="Mercy Mission Hospital Building"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl border border-blue-50 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-800">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Fast Response</p>
                  <p className="text-gray-900 font-bold">24/7 Emergency</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">We respond to emergencies within minutes, ensuring you get the care you need immediately.</p>
            </motion.div>

            {/* Decorative dots */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[radial-gradient(#1e3a8a_2px,transparent_2px)] [background-size:20px_20px] opacity-20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: Stethoscope, title: "Expert Doctors", desc: "Our team consists of highly qualified and experienced medical professionals." },
    { icon: ShieldCheck, title: "Safe & Secure", desc: "We maintain the highest standards of hygiene and patient safety." },
    { icon: Clock, title: "24/7 Services", desc: "Round-the-clock medical care for both inpatient and outpatients." },
    { icon: Activity, title: "Modern Tech", desc: "Equipped with state-of-the-art diagnostic and surgical equipment." },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-200 transition-all hover:shadow-xl hover:shadow-blue-800/5 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800 mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mb-12 lg:mb-0"
          >
            <div className="aspect-square relative flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-100 rounded-full scale-90" />
              <img
                src="https://lh3.googleusercontent.com/d/1omw1fxii5tjP8S2gGT5TCdE5zNaRp4ne"
                alt="Mercy Mission History"
                className="w-[85%] aspect-square rounded-[40px] object-cover relative z-10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-0 right-0 w-48 h-48 bg-white p-4 rounded-3xl shadow-xl z-20 border border-gray-100">
                <div className="w-full h-full rounded-2xl bg-blue-800 flex flex-col items-center justify-center text-white">
                  <p className="text-4xl font-bold">25+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Years of Mercy</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">Our Story</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6 font-serif">A Legacy of Healing & Compassion</h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded by the Sisters of Mercy, Mercy Mission Hospital Eldama Ravine has been a cornerstone of health in Baringo County for decades. What started as a small clinic has grown into a comprehensive mission hospital.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our mission is to provide affordable, accessible, and high-quality healthcare that honors the dignity of every person. We believe in treatings not just the body, but the soul.
            </p>
            
            <div className="space-y-4">
              {[
                "Catholic Mission Affiliated",
                "Patient-Centered Care Approach",
                "Community Health Programs",
                "Holistic Healing Environment"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-gray-900 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Maternity", desc: "Safe delivery and specialized neonatal care for mothers and newborns.", icon: Baby },
    { title: "General Surgery", desc: "Modern operating theaters for elective and emergency procedures.", icon: Stethoscope },
    { title: "Diagnostics", desc: "Advanced Lab, X-ray, and Ultrasound services for accurate results.", icon: Activity },
    { title: "Pediatrics", desc: "Compassionate child healthcare and immunization services.", icon: Heart },
    { title: "Pharmacy", desc: "Well-stocked pharmacy providing quality and affordable medicines.", icon: ShieldCheck },
    { title: "Dental Care", desc: "Comprehensive dental checkups, cleaning, and procedures.", icon: Activity },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">Specialized Care</h2>
        <h3 className="text-5xl font-bold text-gray-900 mb-6 font-serif">Comprehensive Medical Services</h3>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We offer a wide range of medical specialties to meet the diverse needs of our community.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800 mb-8 group-hover:bg-blue-800 group-hover:text-white transition-colors duration-500">
                <s.icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
              <button className="text-blue-800 font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Details <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 bg-blue-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/d/1ivBVqZEvhBlosEPM2S-lBULaEafp2HBw')] bg-cover bg-center opacity-10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
          {[
            { label: "Patients Yearly", val: "50,000+" },
            { label: "Successful Surgeries", val: "1,200+" },
            { label: "Beds Capacity", val: "150+" },
            { label: "Expert Nurses", val: "80+" },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-4xl lg:text-5xl font-bold mb-2 tracking-tight">{s.val}</div>
              <div className="text-blue-100 text-sm font-medium uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">Location & Contact</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-8 font-serif">Visit Our Hospital Today</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Our Location</h4>
                  <p className="text-gray-600">Off Kampi Ya Moto Rd, Eldama Ravine Town,<br />Baringo County, Kenya</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Emergency Calls</h4>
                  <p className="text-gray-600">+254 722 000000 / +254 733 111111</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email Us</h4>
                  <p className="text-gray-600">info@mercymissionhospital.co.ke</p>
                </div>
              </div>
            </div>

            <div className="aspect-video w-full rounded-[32px] overflow-hidden bg-gray-100 grayscale hover:grayscale-0 transition-all cursor-pointer border border-gray-100 shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.08381!2d35.71!3d0.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17812e123!2sEldama%20Ravine!5e0!3m2!1sen!2ske!4v1713596400" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100"
          >
            <h4 className="text-2xl font-bold mb-8">Send Us a Message</h4>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-800 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500">Phone</label>
                  <input type="tel" placeholder="+254..." className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-800 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-800 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500">Department</label>
                <select className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-800 outline-none transition-all appearance-none cursor-pointer">
                  <option>General Inquiry</option>
                  <option>Maternity</option>
                  <option>Emergency</option>
                  <option>Dental</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500">Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-800 outline-none transition-all resize-none" />
              </div>
              <button className="w-full bg-blue-800 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-900 transition-all shadow-xl shadow-blue-800/20">
                Send Message Now
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-gray-800">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img 
                src="https://lh3.googleusercontent.com/d/1kVY81uuVCJDXjU6BviZ5yxYPPAgsRWsY" 
                alt="Mercy Mission Logo" 
                className="h-12 w-auto brightness-0 invert" 
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-bold tracking-tight">Mercy Mission</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Serving the community of Eldama Ravine with dedication, skill, and mercy. Your health is our sacred mission.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'LN'].map((social) => (
                <div key={social} className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-xs font-bold hover:bg-blue-600 hover:border-blue-600 transition-all cursor-pointer">
                  {social}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Services', 'Medical Team', 'Latest News', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Patient Info</h4>
            <ul className="space-y-4">
              {['NHIF Accreditation', 'Insurance Partners', 'Patient Rights', 'Billing Info', 'Visitation Hours', 'Feedback Form'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Working Hours</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-gray-400">
                <span>Emergency</span>
                <span className="text-blue-400 font-bold">24 Hours / 7 Days</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Outpatient</span>
                <span>8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Administration</span>
                <span>8:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Visiting Hours</span>
                <span>12PM - 2PM, 4PM - 6PM</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Mercy Mission Hospital Eldama Ravine. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
