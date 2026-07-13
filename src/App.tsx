const services = [
  {
    title: "Gestion Locative",
    description: "Nous gérons vos annonces et optimisons vos revenus locatifs.",
    details: ["Optimisation des annonces", "Gestion des calendriers", "Communication voyageurs 24/7", "Ajustement des tarifs"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Accueil & Logistique",
    description: "Un accueil cinq étoiles pour vos voyageurs dès leur arrivée.",
    details: ["Check-in & Check-out physiques", "Remise des clés", "Livret d'accueil personnalisé", "Assistance pendant le séjour"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    title: "Entretien & Ménage",
    description: "Une propreté irréprochable pour chaque nouvelle location.",
    details: ["Ménage professionnel", "Blanchisserie (draps & serviettes)", "Maintenance rapide", "Vérification post-séjour"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
];

const locations = ["Dunkerque", "Bray-Dunes", "Malo-les-Bains", "Leffrinckoucke"];

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-slate-900 text-amber-400 font-serif text-xl font-bold">
              É
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none tracking-tight text-slate-900 uppercase">
                Élite Home Service
              </span>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                Conciergerie Littorale
              </span>
            </div>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Nos Services</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">À Propos</a>
            <a href="#contact" className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-95 shadow-lg shadow-slate-200">
              Obtenir un Devis
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-slate-950 py-24 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000" 
            alt="Villa de luxe bord de mer" 
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Dunkerque · Bray-Dunes · Malo
            </div>
            <h1 className="text-4xl font-serif font-bold tracking-tight text-white sm:text-7xl leading-tight">
              L'Excellence de la Conciergerie sur la <span className="text-amber-400">Côte d'Opale.</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-300 max-w-2xl">
              Confiez-nous la gestion de votre résidence secondaire. Nous transformons la gestion immobilière en une expérience sereine et haut de gamme pour vous et vos voyageurs.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="rounded-full bg-amber-400 px-10 py-4 text-sm font-bold text-slate-950 shadow-xl shadow-amber-400/20 transition-all hover:bg-amber-300 hover:-translate-y-0.5">
                Demander un Devis Gratuit
              </a>
              <a href="#services" className="rounded-full border border-white/30 bg-white/5 px-10 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10">
                Découvrir nos Services
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Stats/Trust */}
      <section className="bg-white py-12 border-b border-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">4.2/5</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Note Google</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">24/7</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Assistance</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">100%</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Sérénité</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">Elite</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Service Local</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">Nos Expertises</h2>
            <p className="mt-4 text-4xl font-serif font-bold text-slate-900">Une gestion sur mesure.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="group rounded-3xl border border-slate-100 bg-white p-10 shadow-sm transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-amber-400 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="mb-4 text-2xl font-bold text-slate-900">{service.title}</h3>
                <p className="mb-8 text-slate-600 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-3 text-sm font-medium text-slate-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200" 
                alt="Bureau haut de gamme" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 hidden lg:block w-64 rounded-2xl bg-amber-400 p-8 shadow-xl">
                <p className="text-slate-950 font-bold text-lg leading-snug">
                  Expert local à Dunkerque et ses environs.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">Qui Sommes-Nous ?</h2>
              <p className="text-4xl font-serif font-bold text-slate-900">Votre partenaire confiance sur le littoral.</p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Chez Élite Home Service, nous transformons la gestion immobilière en une expérience fluide et sans stress. Basés au cœur de la région dunkerquoise, notre équipe se spécialise dans l'optimisation du potentiel de votre propriété tout en garantissant un accueil cinq étoiles à vos voyageurs.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {locations.map((loc) => (
                  <div key={loc} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-bold text-slate-700">{loc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=2000" 
            alt="Plage de Malo-les-Bains" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center space-y-10">
          <h2 className="text-4xl font-serif font-bold text-white sm:text-5xl">Prêt à valoriser votre patrimoine ?</h2>
          <p className="text-xl text-slate-300">
            Contactez-nous pour une étude personnalisée de votre projet locatif et découvrez comment nous pouvons maximiser vos revenus.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:0000000000" className="rounded-full bg-amber-400 px-12 py-5 text-sm font-bold text-slate-950 transition-all hover:bg-amber-300 shadow-xl shadow-amber-400/20">
              Nous Appeler
            </a>
            <button className="rounded-full border border-white/30 bg-white/5 px-12 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10">
              Envoyer un Message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-amber-400 font-serif text-sm font-bold">
                É
              </div>
              <span className="font-bold uppercase tracking-tight text-slate-900">Élite Home Service</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-slate-900 transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-slate-900 transition-colors">CGV</a>
            </div>
          </div>
          <div className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest">
            © 2026 Élite Home Service. Conciergerie d'Excellence sur la Côte d'Opale.
          </div>
        </div>
      </footer>
    </div>
  );
}
