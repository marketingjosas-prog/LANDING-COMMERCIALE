import { JosasLogo } from '../components/JosasLogo';

export function SiteFooter() {
  return (
    <footer className="bg-[#0c1730] text-white border-t border-white/10">
      <div className="jsi-wrap py-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <JosasLogo variant="white" className="h-9" />
            <p className="jsi-h3 mt-6">Il potere di scegliere.</p>
          </div>
          <address className="jsi-body not-italic text-white/85">
            Via della Fontanella di Borghese, 35, 00186 Roma<br />
            <a href="tel:+390683778299" className="font-semibold text-white">06 83778299</a>
            {', '}
            <a href="mailto:info@josasimmobiliare.com" className="font-semibold text-white">info@josasimmobiliare.com</a><br />
            Dal lunedì al venerdì dalle 9.30 alle 20.00, il sabato dalle 9.30 alle 13.30
          </address>
        </div>

        <div className="border-t border-white/10 mt-10 pt-5 flex flex-col sm:flex-row gap-3 sm:justify-between font-montserrat text-[12px] text-white/55">
          <p>© {new Date().getFullYear()} Josas Immobiliare Srl, P.IVA 12314171005</p>
          <p className="flex gap-4">
            <a href="https://www.josasimmobiliare.com/privacy-policy/" className="hover:text-white">Privacy</a>
            <a href="https://www.josasimmobiliare.com/cookie-policy/" className="hover:text-white">Cookie</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
