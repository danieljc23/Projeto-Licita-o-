/* Cópias visuais das telas reais (mesmas classes e componentes do app), com dados fictícios. */
import { Copy, CreditCard, QrCode, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Portal do aluno: card de aviso no topo (AvisoMensalidadeCard), situação "vespera_util". */
export function AvisoCard({ highlight = false }: { highlight?: boolean }) {
  return (
    <Card className={cn("relative shadow-card border-warning/50 bg-warning/15", highlight && "ring-4 ring-primary/60")} role="status">
      <span className="absolute right-1 top-1 grid size-11 place-items-center rounded-full text-muted-foreground">
        <X className="size-4" />
      </span>
      <CardContent className="space-y-3 py-4 pr-12">
        <p className="text-base font-semibold leading-snug">Sua mensalidade vence amanhã (10/12) — R$ 180,00</p>
        <p className="text-sm text-muted-foreground">Pague hoje pelo Pix e evite atraso.</p>
        <div className="flex flex-wrap gap-2">
          <Button className="h-11 flex-1" tabIndex={-1}>
            Pagar com Pix
          </Button>
          <Button variant="outline" className="h-11 flex-1" tabIndex={-1}>
            Ver detalhes
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Já pagou? Toque em <span className="font-medium text-primary">"Já paguei"</span> para avisar seu personal.
        </p>
      </CardContent>
    </Card>
  );
}

/** "Minha mensalidade" (ParcelaCard). */
export function MensalidadeCard({ informado = false, badge = "Vence em 1 dia" }: { informado?: boolean; badge?: string }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-lg font-bold tracking-tight">Minha mensalidade</h2>
      <Card>
        <CardContent className="space-y-3 py-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium">Mensalidade de dezembro</p>
              <p className="text-sm text-muted-foreground">Vence em 10/12</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">R$ 180,00</p>
              <Badge variant="secondary">{badge}</Badge>
            </div>
          </div>
          {informado ? (
            <p className="rounded-md bg-primary/10 px-3 py-2 text-sm">Pagamento informado — aguardando confirmação</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button className="h-11 flex-1" tabIndex={-1}>
                Pagar com Pix
              </Button>
              <Button variant="outline" className="h-11 flex-1" tabIndex={-1}>
                Já paguei
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

/** Painel "Pagar com Pix" (PixDialog), sem o fundo escuro do diálogo. */
export function PixPainel({ qr = false }: { qr?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-background p-5 shadow-lg">
      <div className="space-y-1.5">
        <h3 className="text-lg font-semibold leading-none tracking-tight">Pagar com Pix</h3>
        <p className="text-sm text-muted-foreground">Mensalidade de dezembro · R$ 180,00</p>
      </div>
      <div className="mt-4 space-y-3">
        <p className="text-sm">
          Recebedor: <strong>Lucas Andrade</strong>
        </p>
        <Button className="h-12 w-full text-base" tabIndex={-1}>
          <Copy className="mr-2 size-5" /> Copiar Pix copia e cola
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-11" tabIndex={-1}>
            <QrCode className="mr-2 size-4" /> {qr ? "Ocultar QR" : "Ver QR Code"}
          </Button>
          <Button variant="outline" className="h-11" tabIndex={-1}>
            Copiar só a chave
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">Confira o nome do recebedor no app do banco antes de confirmar.</p>
      </div>
      <Button variant="secondary" className="mt-4 h-11 w-full" tabIndex={-1}>
        Já paguei
      </Button>
    </div>
  );
}

/** Item da lista de notificações (aluno informou pagamento). */
export function NotifPagamento() {
  return (
    <ul className="divide-y divide-border rounded-xl border border-border bg-card">
      <li className="group flex items-start gap-2 bg-accent/30 px-3 py-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CreditCard className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-medium">Aluno informou pagamento</p>
            <span className="shrink-0 text-[11px] text-muted-foreground">agora</span>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">Thiago Lima informou o pagamento de dezembro (R$ 180,00). Confira e registre.</p>
          <span className="mt-1 inline-block text-xs font-medium text-primary">Abrir</span>
        </div>
      </li>
    </ul>
  );
}
