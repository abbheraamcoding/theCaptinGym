/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Workouts', href: '#features' },
    { name: 'Programs', href: '#membership' },
    { name: 'About', href: '#about' },
  ];

  return (
    <div className="min-h-screen bg-surface selection:bg-primary selection:text-on-primary">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-xl py-4 shadow-2xl shadow-black/40' : 'bg-transparent py-6'} px-8`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#home" className="text-xl font-black italic text-primary tracking-tighter font-headline uppercase">
            The Captain Gym
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center font-headline uppercase tracking-tighter font-black">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-on-surface hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/918686666988"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-headline px-6 py-2 rounded-lg uppercase font-black tracking-tighter hover:scale-95 transition-transform duration-200 scale-98-on-click items-center justify-center"
            >
              Join Now
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-primary p-2 flex items-center justify-center cursor-pointer"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-surface-container-high border-t border-outline-variant/20 flex flex-col p-8 space-y-6 md:hidden z-[110]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-headline font-black uppercase tracking-tighter text-on-surface hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/918686666988"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="bg-primary text-on-primary font-headline py-4 rounded-lg text-center uppercase font-black tracking-tighter"
              >
                Join Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida/ADBb0uhP1KwcjwdyYpkIow2dXvpuxvsyjw23HP3GGQA8fXTniUrr723OIpwZ2nWcIIMONAcsFVsjQSpS-v8MjR5Tfp5ZW_B7QJHchkececRGaexSRTdljtK82gPxsrw7t_-xQ6SZ2NERj95wO7OwnbOOqEwmb38Pvpw6ILfWzxIiWDjz12cH2DQrem7hFJGDxG_8KGDstGNguWr8BvVnEnnRlvWJFxj1h3uuen_LyLch6rH21_stQe_rs7jkWVc2Im7Doq62-bljBef8"
            alt="The Captain Gym Interior"
            className="w-full h-full object-cover opacity-40 grayscale-[0.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
        </div>
        <div className="relative z-10 px-8 md:px-16 w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full border border-outline-variant/20">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="font-headline text-xs font-bold tracking-widest uppercase text-on-surface-variant">4.9 Stars | 94 Reviews</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-headline font-black uppercase leading-[0.9] tracking-tighter">
              Train Hard.<br /><span className="text-primary italic">Transform</span><br />Yourself.
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl font-body leading-relaxed">
              Elite tactical training environment designed for results. High-performance gear, expert mentorship, and a community built on discipline.
            </p>
            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <a
                href="https://wa.me/918686666988"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-headline px-10 py-5 rounded-lg text-lg uppercase font-black tracking-tighter hover:scale-95 transition-transform duration-200 scale-98-on-click flex items-center justify-center"
              >
                Join Now
              </a>
              <a
                href="#membership"
                className="bg-surface-container-highest text-on-surface font-headline px-10 py-5 rounded-lg text-lg uppercase font-black tracking-tighter hover:bg-surface-bright transition-colors scale-98-on-click flex items-center justify-center"
              >
                View Membership Plans
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-8 -left-8 w-32 h-32 border-t-4 border-l-4 border-primary/30 z-0"></div>
            <img
              src="https://lh3.googleusercontent.com/aida/ADBb0uha4XqjXLNro1K9UCawaNlVAUOeaoKDTN4vtL1YfMZymw_xDd9P07ZAxzmL83vtF_GNfLekL9GBBOLJWU_gSytQy-38rEPnrbF6n4kZNTY-cl56em5MG6KkZUEmusY2Q9o9HSaHP-LBZyRIE4vtV4tUainH0jOR2jasWWZM-kP8OFCt5DEWeMvwN_-lOlein3yJWaxYjKtn2gBxubSBBjDHDjLEn1j6Z37MtBXJdJvjlpB-G5rqCtsFfxtVwp_OlroPVw34LQec"
              alt="Transformation Journey"
              className="relative z-10 w-full rounded-xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl h-[500px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-on-primary p-6 z-20 font-headline font-black italic uppercase tracking-tighter text-2xl shadow-xl">
              Transformation Journey
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter">Commanded by Experience</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Founded on the principles of military precision and athletic excellence. Our head trainer, <span className="text-primary font-bold">Naveen</span>, personally tracks every member's progress, ensuring no plateau goes unchallenged.
            </p>
            <div className="bg-surface-container-highest/50 p-8 rounded-xl space-y-4">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary text-4xl">monitoring</span>
                <p className="font-headline font-bold uppercase tracking-widest text-sm">Personal Tracking Systems</p>
              </div>
              <p className="text-on-surface-variant italic">"We don't just count reps; we measure the grit behind every movement. Your transformation is our only objective."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="py-32 px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <h2 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter max-w-xl">Tactical Features & Facilities</h2>
            <p className="text-on-surface-variant uppercase tracking-widest text-sm font-bold">The Equipment of Champions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Feature */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container-high p-10 rounded-xl relative overflow-hidden group"
            >
              <div className="relative z-10 space-y-4">
                <span className="material-symbols-outlined text-primary text-5xl">fitness_center</span>
                <h3 className="text-3xl font-headline font-black uppercase tracking-tighter">Modern Equipment</h3>
                <p className="text-on-surface-variant max-w-md">Industrial-grade strength machines and olympic lifting platforms for the elite athlete.</p>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] opacity-10 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>fitness_center</span>
              </div>
            </motion.div>
            {/* Small Feature */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-surface-container-low p-10 rounded-xl border-t-2 border-primary/20 flex flex-col justify-between"
            >
              <span className="material-symbols-outlined text-primary text-4xl">nutrition</span>
              <div>
                <h3 className="text-2xl font-headline font-black uppercase tracking-tighter mb-2">Diet Plans</h3>
                <p className="text-on-surface-variant text-sm">Customized nutritional mapping to fuel your specific goals.</p>
              </div>
            </motion.div>
            {/* Row 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-surface-container-low p-10 rounded-xl border-t-2 border-primary/20 flex flex-col justify-between"
            >
              <span className="material-symbols-outlined text-primary text-4xl">groups</span>
              <div>
                <h3 className="text-2xl font-headline font-black uppercase tracking-tighter mb-2">Personal Trainers</h3>
                <p className="text-on-surface-variant text-sm">1-on-1 tactical coaching for guaranteed performance gains.</p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container-high p-10 rounded-xl flex items-center justify-between overflow-hidden"
            >
              <div className="space-y-4">
                <h3 className="text-3xl font-headline font-black uppercase tracking-tighter">Strength & Cardio</h3>
                <p className="text-on-surface-variant">Dedicated zones for explosive power and endurance.</p>
              </div>
              <div className="hidden md:flex gap-4">
                <div className="w-24 h-24 bg-surface-bright flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-primary text-4xl">bolt</span>
                </div>
                <div className="w-24 h-24 bg-surface-bright flex items-center justify-center rounded-lg">
                  <span className="material-symbols-outlined text-primary text-4xl">favorite</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-surface-container-lowest overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter">Verified Commendations</h2>
            <div className="flex items-center justify-center gap-4">
              <div className="flex text-primary">
                {[1, 2, 3, 4].map(i => <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
              </div>
              <span className="font-headline font-bold text-xl uppercase tracking-tighter">4.9 Overall Rating</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { initial: 'V', name: 'Vikas Viky', text: 'Best place for transformation. Naveen sir tracks everything very professionally. Highly recommended!' },
              { initial: 'B', name: 'Bindu Anu', text: 'Equipment is top-notch and the atmosphere is very focused. No distractions, just pure hard work.' },
              { initial: 'T', name: 'Thulaseeram N', text: 'Affordable pricing for the quality of training you get. The best gym in the Meerpet area without doubt.' }
            ].map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-surface p-8 rounded-xl border border-outline-variant/10 shadow-2xl relative"
              >
                <div className="absolute -top-4 -left-4 bg-primary text-on-primary w-10 h-10 flex items-center justify-center rounded-lg font-black italic">{review.initial}</div>
                <div className="flex text-primary mb-4 text-sm">
                  {[1, 2, 3, 4, 5].map(i => <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                </div>
                <p className="text-on-surface-variant italic mb-6">"{review.text}"</p>
                <h4 className="font-headline font-black uppercase tracking-tighter text-primary">{review.name}</h4>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Verified Member</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="membership" className="py-32 px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <h2 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter text-center">Membership Commands</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Monthly */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-low p-12 rounded-xl border border-outline-variant/20 hover:border-primary/40 transition-colors flex flex-col items-center text-center">
              <h3 className="text-2xl font-headline font-black uppercase tracking-widest mb-2">Monthly</h3>
              <p className="text-on-surface-variant text-sm mb-10">Short-term mission</p>
              <ul className="space-y-4 text-left w-full mb-12 text-sm text-on-surface-variant">
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Full gym access</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Basic tracking</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Free parking</li>
              </ul>
              <a href="https://wa.me/918686666988" target="_blank" rel="noopener noreferrer" className="w-full bg-surface-container-highest text-on-surface font-headline py-4 rounded-lg font-black uppercase tracking-tighter scale-98-on-click flex items-center justify-center hover:bg-surface-bright transition-colors">Contact for Pricing</a>
            </motion.div>
            {/* Quarterly */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-high p-12 rounded-xl border-2 border-primary relative flex flex-col items-center text-center transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary-container px-4 py-1 font-headline font-black uppercase tracking-tighter text-xs rounded">Most Popular</div>
              <h3 className="text-2xl font-headline font-black uppercase tracking-widest mb-2">Quarterly</h3>
              <p className="text-primary font-bold text-sm mb-10">Commitment phase</p>
              <ul className="space-y-4 text-left w-full mb-12 text-sm">
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Full gym access</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Diet plan consultation</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Progress tracking</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Cardio zone entry</li>
              </ul>
              <a href="https://wa.me/918686666988" target="_blank" rel="noopener noreferrer" className="w-full bg-primary text-on-primary font-headline py-4 rounded-lg font-black uppercase tracking-tighter scale-98-on-click flex items-center justify-center hover:opacity-90 transition-opacity">Contact for Pricing</a>
            </motion.div>
            {/* Annual */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-low p-12 rounded-xl border border-outline-variant/20 hover:border-primary/40 transition-colors flex flex-col items-center text-center">
              <h3 className="text-2xl font-headline font-black uppercase tracking-widest mb-2">Annual</h3>
              <p className="text-on-surface-variant text-sm mb-10">The ultimate lifestyle</p>
              <ul className="space-y-4 text-left w-full mb-12 text-sm text-on-surface-variant">
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> All features included</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Personal PT orientation</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> priority scheduling</li>
                <li className="flex gap-2"><span className="material-symbols-outlined text-primary text-xs">done</span> Merchandise discount</li>
              </ul>
              <a href="https://wa.me/918686666988" target="_blank" rel="noopener noreferrer" className="w-full bg-surface-container-highest text-on-surface font-headline py-4 rounded-lg font-black uppercase tracking-tighter scale-98-on-click flex items-center justify-center hover:bg-surface-bright transition-colors">Contact for Pricing</a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter text-center">The Command Center</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "https://lh3.googleusercontent.com/aida/ADBb0uhP1KwcjwdyYpkIow2dXvpuxvsyjw23HP3GGQA8fXTniUrr723OIpwZ2nWcIIMONAcsFVsjQSpS-v8MjR5Tfp5ZW_B7QJHchkececRGaexSRTdljtK82gPxsrw7t_-xQ6SZ2NERj95wO7OwnbOOqEwmb38Pvpw6ILfWzxIiWDjz12cH2DQrem7hFJGDxG_8KGDstGNguWr8BvVnEnnRlvWJFxj1h3uuen_LyLch6rH21_stQe_rs7jkWVc2Im7Doq62-bljBef8",
              "https://lh3.googleusercontent.com/aida/ADBb0uisC6aKq0sBdZe4MLaBZOhrTu8F8lIVW0kV4PXG6Tp52VBjFcLBC_dhwR12z8fGduKAgGJ9rpEWcK6WPUMQSg_nt9Lek0CdOM6PktwGI5gDvFIhX8O_9uhVZ2UkeGILkU4yUsKFlwB321iGYhXSDnczJ95yqzfRc6x2GkkcIwUlVOW6bT2v24IgblibSm_sIm67S5v8vEtabuVMLho6yvydZk5K1_MwXCAiL2PKS3MgccjkvglgdWFCRb79rjeWPENlX1GDir-8",
              "https://lh3.googleusercontent.com/aida/ADBb0uiU-RHlHjNSTC7a1hWpIR-pR_dsnYTcTOv1DMFEIHknKvD1ZbgjKWkMc0c_zn5gNyC94SdFtP_aP2nUShxUKdzWTSRnam_Mf2VpJow26iWt3JTF-7TFyeq9fchof1lOASwVNn3VsEmBL3cn-ashqorT9w9hEt53fRS0QxwmbTmtAZQO-a15EgD_YDAFuvfn1qVkSvOSLRIbedyMB6IVKj1hclhVrwsDYy_iEwyuiN0HK5c8GuL6rhB08TbEVLbUaT6pPRtzENBu",
              "https://lh3.googleusercontent.com/aida/ADBb0uhWFSlAAP4b653U1ODRJHV6h_Q7oxeE7FetLXlzvEazkqLrSGG8Hq2klukr7mrlk--cGKvAseLCAMtAhmKlKVmFYxV-_b2CuVXvgvUOBJtQMjeR3npTD0x2jdQ3ZZIl9JeD0g4DCzsdXObBdDZjphvJeTRV36VNY56uN-oV7IwYQKpFOsJwAsp2f-zVBGsojINSYC4Z3Dak86zI2MD3FU_WwZLDH_WvLAYnxTw4tROVEPslifb6g0ZK_OaN9PoPjI4qMm-7dLRr",
              "https://lh3.googleusercontent.com/aida/ADBb0uha4XqjXLNro1K9UCawaNlVAUOeaoKDTN4vtL1YfMZymw_xDd9P07ZAxzmL83vtF_GNfLekL9GBBOLJWU_gSytQy-38rEPnrbF6n4kZNTY-cl56em5MG6KkZUEmusY2Q9o9HSaHP-LBZyRIE4vtV4tUainH0jOR2jasWWZM-kP8OFCt5DEWeMvwN_-lOlein3yJWaxYjKtn2gBxubSBBjDHDjLEn1j6Z37MtBXJdJvjlpB-G5rqCtsFfxtVwp_OlroPVw34LQec"
            ].map((src, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className={`h-64 overflow-hidden rounded-xl bg-surface-container-high ${idx % 2 !== 0 ? 'md:mt-12' : ''} ${idx === 2 ? 'lg:mt-6' : ''}`}
              >
                <img
                  src={src}
                  alt={`Gym Facility ${idx + 1}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter">Locate Your Objective</h2>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <h4 className="font-headline font-black uppercase tracking-widest text-sm mb-1">Operational Hours</h4>
                  <p className="text-on-surface-variant">Daily: 5:00 AM – 10:30 AM & 4:30 PM – 9:30 PM</p>
                  <p className="text-primary font-bold text-xs uppercase mt-1">Closes Today at 9:30 PM</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <h4 className="font-headline font-black uppercase tracking-widest text-sm mb-1">Comm-Link</h4>
                  <a href="tel:+918686666988" className="text-on-surface-variant hover:text-primary transition-colors text-lg font-bold">086866 66988</a>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h4 className="font-headline font-black uppercase tracking-widest text-sm mb-1">Coordinates</h4>
                  <p className="text-on-surface-variant">Sarvodaya Colony, Meerpet, Hyderabad, Telangana 500097</p>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="https://wa.me/918686666988" target="_blank" rel="noopener noreferrer" className="bg-surface-container-high p-4 rounded-lg hover:text-primary transition-colors flex items-center gap-2 font-headline font-black uppercase tracking-widest text-xs">
                <span className="material-symbols-outlined">share</span> WhatsApp
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="bg-surface-container-high p-4 rounded-lg hover:text-primary transition-colors font-headline font-black uppercase tracking-widest text-xs flex items-center gap-2">
                Instagram <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            </div>
          </div>
          <div className="relative h-[400px] md:h-full min-h-[400px] rounded-xl overflow-hidden grayscale border-2 border-outline-variant/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.972352220452!2d78.53696807516335!3d17.316828583557993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba33333333333%3A0x6b5d6f45532298c5!2sThe%20Captain%20Gym!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <a
              href="https://maps.app.goo.gl/3A3yE5u9zV6p8D17A"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 bg-primary text-on-primary-container px-4 py-2 rounded font-headline font-black uppercase tracking-tighter text-xs shadow-xl flex items-center gap-2 hover:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-sm">map</span> Open in Maps
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest w-full py-16 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
          <a href="#home" className="text-lg font-bold text-primary font-headline uppercase italic">
            The Captain Gym
          </a>
          <div className="flex flex-wrap justify-center gap-8 font-headline text-sm tracking-widest uppercase">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-on-surface-variant hover:text-primary transition-colors">{link.name}</a>
            ))}
          </div>
          <div className="text-on-surface-variant font-headline text-sm tracking-widest uppercase text-center md:text-right">
            © 2025 THE IRON COMMAND | THE CAPTAIN GYM
          </div>
        </div>
      </footer>

      {/* Floating Action (WhatsApp) */}
      <div className="fixed bottom-8 right-8 z-[200]">
        <a
          href="https://wa.me/918686666988"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container rounded-full p-4 w-16 h-16 flex items-center justify-center shadow-[0_40px_40px_0_rgba(0,0,0,0.4)] hover:scale-110 transition-transform active:scale-95 group relative cursor-pointer"
        >
          <span className="material-symbols-outlined text-3xl">chat</span>
          <div className="absolute right-20 bg-surface-container-high text-on-surface px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
            <p className="font-headline font-bold text-xs">WhatsApp Support</p>
            <p className="text-[10px] text-primary">086866 66988</p>
          </div>
        </a>
      </div>
    </div>
  );
}
