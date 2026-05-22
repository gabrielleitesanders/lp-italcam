import { Rocket } from 'lucide-react';
import { Button } from '../components/Button';

export function FooterCTA() {
  return (
    <>
      <section className="relative overflow-hidden bg-italcam-blue-dark text-white py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-italcam-blue-dark via-italcam-blue-dark to-italcam-blue" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-italcam-blue-light/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-italcam-green/10 blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Pronto para expandir suas fronteiras comerciais?
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Dê o próximo passo em direção à maior comunidade de negócios
            bilaterais de São Paulo.
          </p>

          <div className="mt-10 flex justify-center">
            <Button
              variant="secondary"
              size="lg"
              icon={<Rocket className="w-5 h-5" />}
              onClick={() => {}}
            >
              Enviar minha candidatura agora
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-italcam-ink text-white/70 py-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-center md:text-left">
            <p className="font-semibold text-white">
              Câmara de Comércio Italiana de São Paulo
            </p>
            <p className="mt-1 text-white/60">
              Fundada em 1902. Todos os direitos reservados.
            </p>
          </div>
          <nav className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-white transition-colors">
              LGPD
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
