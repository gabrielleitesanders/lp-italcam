export function SocialProof() {
  const logos = [
    'Marca 01',
    'Marca 02',
    'Marca 03',
    'Marca 04',
    'Marca 05',
    'Marca 06',
  ];

  return (
    <section className="bg-white py-16 lg:py-20 border-b border-italcam-ink/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <p className="text-center text-italcam-ink/70 max-w-2xl mx-auto text-base lg:text-lg">
          Junte-se a grandes marcas e a uma rede restrita presente em{' '}
          <span className="font-semibold text-italcam-ink">5 estados do Brasil</span>{' '}
          e conectada ao mundo.
        </p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {logos.map((logo) => (
            <div
              key={logo}
              className="h-16 rounded-lg bg-italcam-ink/[0.04] flex items-center justify-center text-italcam-ink/40 text-sm font-medium hover:bg-italcam-ink/[0.06] transition-colors"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
