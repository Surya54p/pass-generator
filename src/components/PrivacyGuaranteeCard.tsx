import { Code2, Cpu, ExternalLink, Lock, ServerOff } from 'lucide-react';

const GITHUB_REPO_URL = 'https://github.com/Surya54p/pass-generator';

export function PrivacyGuaranteeCard() {
  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-5">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold tracking-normal text-foreground">
          Privasi & Keamanan Lokal
        </h2>
      </div>

      <div className="space-y-3">
        <div className="bg-background border border-border rounded-xl p-3.5 flex items-start gap-3">
          <Cpu className="h-4 w-4 text-zinc-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-normal text-foreground">
              100% Berjalan di Sisi Klien
            </p>
            <p className="text-xs font-normal text-muted-foreground leading-relaxed">
              Kata sandi dibuat langsung di peramban Anda menggunakan Web Crypto API bawaan perangkat.
            </p>
          </div>
        </div>

        <div className="bg-background border border-border rounded-xl p-3.5 flex items-start gap-3">
          <ServerOff className="h-4 w-4 text-zinc-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-semibold tracking-normal text-foreground">
              Tanpa Server & Tanpa Penyimpanan
            </p>
            <p className="text-xs font-normal text-muted-foreground leading-relaxed">
              Tidak ada data yang dikirim, dicatat, atau disimpan ke server maupun penyimpanan lokal setelah halaman ditutup.
            </p>
          </div>
        </div>
      </div>

      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-10 px-4 inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-secondary text-foreground hover:bg-zinc-800 text-sm font-normal transition-colors"
      >
        <span className="inline-flex items-center gap-2">
          <Code2 className="h-4 w-4 text-zinc-300" />
          <span>Lihat Kode Sumber di GitHub</span>
        </span>
        <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
      </a>
    </section>
  );
}
