export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-[family-name:var(--font-geist)]">
      {/* Nav */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
        <span className="text-xl font-bold tracking-tight">slopbowl</span>
        <nav className="hidden sm:flex gap-8 text-sm text-gray-600">
          <a href="#how-it-works" className="hover:text-gray-900 transition-colors">How it works</a>
          <a href="#menu" className="hover:text-gray-900 transition-colors">Menu</a>
          <a href="#about" className="hover:text-gray-900 transition-colors">About</a>
        </nav>
        <a
          href="#order"
          className="rounded-full bg-orange-500 text-white px-5 py-2 text-sm font-medium hover:bg-orange-600 transition-colors"
        >
          Order now
        </a>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="flex flex-col items-center justify-center text-center px-6 py-28 bg-orange-50">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-4">
            Fresh. Bold. Sloppy.
          </span>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight max-w-3xl leading-none mb-6">
            Bowls that hit different
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mb-10">
            Slopbowl serves up big, messy, flavor-packed bowls made from the
            freshest ingredients. No fuss, just flavor.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              id="order"
              href="#menu"
              className="rounded-full bg-orange-500 text-white px-8 py-3 font-semibold text-base hover:bg-orange-600 transition-colors"
            >
              Build your bowl
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-gray-300 px-8 py-3 font-semibold text-base hover:border-gray-400 transition-colors"
            >
              See how it works
            </a>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24 px-6 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
            {[
              { step: "01", title: "Pick your base", desc: "Rice, grains, greens, or noodles — your call." },
              { step: "02", title: "Load it up", desc: "Choose proteins, sauces, and as many toppings as you want." },
              { step: "03", title: "Get sloppy", desc: "We pack it full and hand it over. The mess is part of the experience." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <span className="text-4xl font-black text-orange-100">{step}</span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Menu preview */}
        <section id="menu" className="bg-gray-50 py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">The lineup</h2>
            <p className="text-center text-gray-500 mb-16 max-w-md mx-auto">
              Fan favorites, rotating specials, and builds so good they border on irresponsible.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: "Classic Slop", desc: "Grains, slow-cooked beef, pickled slaw, crispy shallots, and our signature brown sauce.", tag: "Fan fave" },
                { name: "Green Machine", desc: "Quinoa base, grilled chicken, avocado, edamame, cucumber, green tahini.", tag: "Healthy-ish" },
                { name: "Fire Bowl", desc: "White rice, spicy pork belly, kimchi, soft egg, sesame, gochujang drizzle.", tag: "Hot" },
                { name: "The Big Slop", desc: "Double protein, double sauce, double toppings. You asked for it.", tag: "Legend" },
                { name: "Veg Out", desc: "Roasted sweet potato, crispy chickpeas, feta, harissa, lemon herb couscous.", tag: "Plant-based" },
                { name: "Build Your Own", desc: "Start from scratch. Pick your base, pick your protein, go wild on toppings.", tag: "Custom" },
              ].map(({ name, desc, tag }) => (
                <div key={name} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-200 transition-colors">
                  <span className="inline-block text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-1 rounded-full mb-3">
                    {tag}
                  </span>
                  <h3 className="font-bold text-lg mb-2">{name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 px-6 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Slopbowl</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Slopbowl was born out of a simple idea: food should be bold, generous, and a little
            chaotic. We source local, cook fresh, and refuse to apologize for how much sauce we use.
            Come hungry. Leave happy. Probably slightly sticky.
          </p>
        </section>

        {/* CTA */}
        <section className="bg-orange-500 text-white py-20 px-6 text-center">
          <h2 className="text-4xl font-extrabold mb-4">Ready to get sloppy?</h2>
          <p className="text-orange-100 mb-8 text-lg">Order online or find us near you.</p>
          <a
            href="#menu"
            className="inline-block rounded-full bg-white text-orange-500 font-bold px-10 py-3 hover:bg-orange-50 transition-colors"
          >
            Order now
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-400">
        <span>© 2026 Slopbowl. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-600 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gray-600 transition-colors">TikTok</a>
          <a href="#" className="hover:text-gray-600 transition-colors">Contact</a>
        </div>
      </footer>
    </div>
  );
}
