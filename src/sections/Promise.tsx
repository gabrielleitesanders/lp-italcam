import { Network, Globe2, Sparkles } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

const pillars = [
  {
    icon: Network,
    title: 'Networking Bilateral Ativo',
    description:
      'Conexão direta com empresários, executivos de grandes corporações e tomadores de decisão do ambiente ítalo-brasileiro.',
  },
  {
    icon: Globe2,
    title: 'Internacionalização e Expansão',
    description:
      'Suporte estratégico, inteligência de mercado e assessoria personalizada para validar mercados e fechar parcerias além das fronteiras.',
  },
  {
    icon: Sparkles,
    title: 'Visibilidade Premium',
    description:
      'Posicionamento de destaque para a sua marca ou perfil executivo nos canais oficiais da Câmara (Revista Affari, canais digitais e eventos).',
  },
];

export function Promise() {
  return (
    <section className="bg-italcam-cream py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex justify-center">
          <SectionHeader
            eyebrow="Como funcionamos"
            title="A ponte estratégica entre a Itália e o seu crescimento."
            subtitle="Mais do que uma associação, somos um ecossistema ativo de negócios bilaterais."
          />
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-white rounded-2xl p-8 shadow-card border border-italcam-ink/5 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-italcam-blue/10 text-italcam-blue flex items-center justify-center mb-6 group-hover:bg-italcam-blue group-hover:text-white transition-colors">
                <Icon className="w-7 h-7" strokeWidth={2} />
              </div>
              <h3 className="font-display text-2xl font-bold text-italcam-ink leading-snug">
                {title}
              </h3>
              <p className="mt-3 text-italcam-ink/70 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
