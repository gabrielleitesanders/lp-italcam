import {
  Building2,
  User,
  Handshake,
  Megaphone,
  MessagesSquare,
  Globe,
  BarChart3,
  CalendarHeart,
  Sparkles,
  Laptop,
  Users,
  BadgePercent,
  ArrowRight,
} from 'lucide-react';
import { Button } from '../components/Button';
import { BenefitItem } from '../components/BenefitItem';

const companyBenefits = [
  {
    icon: Handshake,
    title: 'Matchmaking Exclusivo',
    description:
      'Nós fazemos a aproximação inteligente e estratégica entre o seu negócio e outros associados com sinergia comercial.',
  },
  {
    icon: Megaphone,
    title: 'Anúncio de Boas-Vindas',
    description:
      'Sua empresa é apresentada com logotipo, link e descrição detalhada para todo o nosso mailing e redes sociais na seção Filo Diretto.',
  },
  {
    icon: MessagesSquare,
    title: 'Comunidade Restrita no WhatsApp',
    description:
      'Acesso a grupos exclusivos segmentados para troca de ideias, experiências e fechamento de negócios em tempo real.',
  },
  {
    icon: Globe,
    title: 'Alcance Multiplicado (Euro Câmaras)',
    description:
      'Conexão estendida aos membros das demais Câmaras Europeias no Brasil.',
  },
  {
    icon: BarChart3,
    title: 'Consultoria de Mercado',
    description:
      'Descontos exclusivos em pesquisas de mercado, feiras internacionais e assessoria jurídica bilateral.',
  },
];

const personBenefits = [
  {
    icon: CalendarHeart,
    title: 'Eventos de Relacionamento',
    description:
      'Convites para jantares executivos, rodadas de negócios presenciais, webinars e happy hours corporativos de alto padrão.',
  },
  {
    icon: Sparkles,
    title: 'Projeção Executiva',
    description:
      'Publicação do seu Curriculum Vitae no site da Câmara e divulgação do seu perfil/LinkedIn na Revista AFFARI (tiragem impressa e digital).',
  },
  {
    icon: Laptop,
    title: 'Plataforma Online Exclusiva',
    description:
      'Acesso ao portal restrito de membros para interagir e agendar reuniões com outros profissionais da rede.',
  },
  {
    icon: Users,
    title: 'Comitês Temáticos de Trabalho',
    description:
      "Oportunidade de integrar comitês estratégicos (como Donne d'Affari, Cojur e a Rete Giovane para jovens de até 35 anos).",
  },
  {
    icon: BadgePercent,
    title: 'Clube de Benefícios',
    description:
      'Descontos exclusivos em produtos, serviços e experiências oferecidos pela própria rede de empresas parceiras.',
  },
];

export function Profiles() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block uppercase tracking-[0.2em] text-xs font-semibold mb-4 text-italcam-blue">
            Escolha o seu perfil
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-italcam-ink">
            Uma associação desenhada para o seu objetivo.
          </h2>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          {/* Empresas */}
          <div className="relative bg-italcam-cream rounded-3xl p-8 lg:p-10 border-2 border-italcam-blue/15 shadow-card">
            <div className="absolute top-0 left-0 right-0 h-1 bg-italcam-blue rounded-t-3xl" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-italcam-blue text-white flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-italcam-blue">
                Para Empresas
              </span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-italcam-ink leading-tight">
              ITALCAM para o seu Negócio
            </h3>
            <p className="mt-4 text-italcam-ink/75 text-lg leading-relaxed">
              Potencialize sua autoridade no mercado e encontre novos parceiros
              comerciais.
            </p>

            <ul className="mt-8 space-y-5">
              {companyBenefits.map((b) => (
                <BenefitItem key={b.title} {...b} accentColor="blue" />
              ))}
            </ul>

            <div className="mt-10">
              <Button
                variant="primary"
                fullWidth
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => {}}
              >
                Candidatar minha empresa à vaga
              </Button>
            </div>
          </div>

          {/* Pessoa Física */}
          <div className="relative bg-italcam-cream rounded-3xl p-8 lg:p-10 border-2 border-italcam-green/20 shadow-card">
            <div className="absolute top-0 left-0 right-0 h-1 bg-italcam-green rounded-t-3xl" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-italcam-green text-white flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-italcam-green">
                Para Profissionais
              </span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-italcam-ink leading-tight">
              ITALCAM para Profissionais e Executivos
            </h3>
            <p className="mt-4 text-italcam-ink/75 text-lg leading-relaxed">
              Faça parte da elite da comunidade de negócios ítalo-brasileira.
            </p>

            <ul className="mt-8 space-y-5">
              {personBenefits.map((b) => (
                <BenefitItem key={b.title} {...b} accentColor="green" />
              ))}
            </ul>

            <div className="mt-10">
              <Button
                variant="primary"
                fullWidth
                className="!bg-italcam-green hover:!bg-italcam-green/90"
                icon={<ArrowRight className="w-5 h-5" />}
                onClick={() => {}}
              >
                Quero me candidatar à associação
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
