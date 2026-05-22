import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';

const faqs = [
  {
    q: 'Como funciona o processo de candidatura?',
    a: 'Basta clicar no botão correspondente ao seu perfil e preencher o formulário de aplicação básica. Nossa equipe analisará os dados do seu negócio ou perfil profissional e entrará em contato em até 48 horas úteis.',
  },
  {
    q: 'A associação possui algum custo?',
    a: 'Sim. Como somos uma instituição sem fins lucrativos focada em investir no desenvolvimento de nossos membros, existem anuidades ajustadas de acordo com o porte da empresa ou modalidade de pessoa física. Os valores detalhados são apresentados após a validação do seu perfil.',
  },
  {
    q: 'Eu preciso ter cidadania italiana ou falar italiano para me associar?',
    a: 'Não. O principal requisito é ter interesse comercial, profissional ou cultural no ecossistema de negócios que envolve as relações Brasil-Itália ou expandir seu networking com empresas desse ecossistema.',
  },
  {
    q: 'O que é a Rete Giovane?',
    a: 'É o nosso comitê focado em jovens profissionais e empreendedores de até 35 anos, desenhado especificamente para fomentar a nova geração de líderes da business community ítalo-brasileira.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-italcam-cream py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="flex justify-center">
          <SectionHeader
            eyebrow="Perguntas Frequentes"
            title="Tudo o que você precisa saber antes de se candidatar."
          />
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-italcam-ink/5 shadow-card overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-italcam-blue rounded-2xl"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-italcam-ink text-lg leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`shrink-0 w-5 h-5 text-italcam-blue transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-italcam-ink/75 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
