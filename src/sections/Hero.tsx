import { Building2, User, ArrowRight, Award } from 'lucide-react';
import { Button } from '../components/Button';

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-italcam-blue text-white">
      {/* Tricolor line top */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-italcam-green" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-italcam-red" />
      </div>

      {/* Decorative gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-italcam-blue via-italcam-blue to-italcam-blue-dark" />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-italcam-blue-light/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-italcam-green/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-24 lg:pt-36 lg:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 mb-8">
            <Award className="w-4 h-4 text-white/90" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.15em] text-white/90">
              FUNDADA EM 1902 • RECONHECIDA POR AMBOS OS GOVERNOS
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight">
            Conecte seu negócio aos maiores líderes da{' '}
            <span className="relative inline-block">
              <span className="relative z-10">comunidade ítalo-brasileira</span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-italcam-green/40 -z-0" />
            </span>{' '}
            e acelere seus resultados.
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            Faça networking qualificado, feche parcerias estratégicas e
            internacionalize sua marca através da Câmara de Comércio Italiana de
            São Paulo.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <Button
              variant="secondary"
              size="lg"
              icon={<Building2 className="w-5 h-5" />}
              iconPosition="left"
              onClick={() => {}}
            >
              Quero candidatar minha empresa
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={<User className="w-5 h-5" />}
              iconPosition="left"
              onClick={() => {}}
            >
              Quero me associar como pessoa física
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-white/70 text-sm">
            <ArrowRight className="w-4 h-4 animate-pulse" />
            <span>Processo de candidatura em até 48h úteis</span>
          </div>
        </div>
      </div>
    </header>
  );
}
