import { ShieldCheck } from 'lucide-react';

export function Trust() {
  return (
    <section className="bg-italcam-ink text-white py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-italcam-blue/20 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-italcam-blue/20 border border-white/10 mb-8">
          <ShieldCheck className="w-8 h-8 text-white" strokeWidth={2} />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
          Por que somos uma comunidade de alta confiança?
        </h2>

        <div className="mt-8 space-y-5 text-lg text-white/80 leading-relaxed">
          <p>
            A ITALCAM adota um processo de seleção rigoroso para a entrada de
            novos membros. Não somos apenas um diretório de empresas, somos uma
            rede baseada em{' '}
            <span className="text-white font-semibold">
              reputação, seriedade e reciprocidade comercial
            </span>
            .
          </p>
          <p>
            Todas as candidaturas passam por uma avaliação criteriosa da nossa
            diretoria antes da aprovação final. Isso garante um ambiente seguro,
            ético e focado em gerar valor real para todos.
          </p>
        </div>
      </div>
    </section>
  );
}
