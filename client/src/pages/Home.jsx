import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0f0d] text-[#e8f5eb] flex flex-col font-body">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center pt-32 pb-24 px-4 overflow-hidden">
        {/* Background Decorative Blur */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-draw/20 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-display font-medium mb-6 leading-tight">
            Play Golf. <span className="text-brand-500 italic">Change Lives.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Join the ultimate community where your love for the game translates into real-world impact. Participate in exclusive draws, track scores, and support meaningful charities.
          </p>
          <div className="flex flex-col flex-wrap sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-brand-500 hover:bg-brand-600 text-[#0a0f0d] font-medium rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              Join the Club
            </Link>
            <Link to="/how-it-works" className="w-full sm:w-auto px-8 py-4 border border-brand-500/30 hover:border-brand-500/80 hover:bg-brand-500/10 text-brand-500 font-medium rounded-full transition-all">
              Discover How It Works
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Statistics */}
      <section className="bg-surface border-y border-border py-16 relative z-10">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Donated to Charities', value: '$2.5M+' },
            { label: 'Active Members', value: '15,000+' },
            { label: 'Charity Tournaments', value: '340' },
            { label: 'Prizes Awarded', value: '$500K+' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-display text-white mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-brand-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 px-4 container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display mb-4">Why Join Us?</h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">Experience the perfect blend of competitive golf and philanthropy.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
             { title: 'Exclusive Draws', icon: '🎫', color: 'bg-draw/10 text-draw', border: 'border-draw/20', desc: 'Enter premium prize draws. From state-of-the-art equipment to exotic golf getaways, exclusively for our community.' },
             { title: 'Track Your Handicap', icon: '⛳', color: 'bg-brand-500/10 text-brand-500', border: 'border-brand-500/20', desc: 'Log your scores, track your progress over time, and compete on leaderboards while maintaining verified handicaps.' },
             { title: 'Support Charities', icon: '❤️', color: 'bg-charity/10 text-charity', border: 'border-charity/20', desc: 'A portion of all subscriptions and draw entries directly funds verified charitable organizations worldwide.' }
          ].map((feature, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.15, duration: 0.5 }}
               className={`p-8 rounded-2xl bg-surface/50 border ${feature.border} hover:-translate-y-2 hover:bg-surface transition-all duration-300`}
             >
               <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center text-2xl mb-6`}>
                 {feature.icon}
               </div>
               <h3 className="text-2xl font-display mb-3">{feature.title}</h3>
               <p className="text-muted leading-relaxed">{feature.desc}</p>
             </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative z-10 mb-12">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-surface to-brand-900/30 border border-brand-500/20 rounded-3xl p-10 md:p-16 text-center max-w-5xl mx-auto relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-draw/10 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display mb-6">Ready to Tee Off for a Cause?</h2>
              <p className="text-lg text-muted mb-10 max-w-xl mx-auto">
                Join thousands of golfers who are already making a difference. Start your membership today and help us change the world, one swing at a time.
              </p>
              <Link to="/register" className="inline-block px-10 py-5 bg-white text-[#0a0f0d] font-bold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] active:scale-95 text-lg">
                Create Your Account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
