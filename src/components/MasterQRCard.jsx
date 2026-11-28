import { useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Copy, Check, QrCode, Users } from 'lucide-react';

export default function MasterQRCard({
  gameId,
  themeId = 'retro-80s',
  ecoInk = false,
  claimedCount = null,
  totalCards = null,
  compact = false
}) {
  const qrWrapperRef = useRef(null);
  const [copied, setCopied] = useState(false);

  if (!gameId) return null;

  const joinUrl = `${window.location.origin}/join/${gameId}?theme=${themeId}&eco=${ecoInk ? '1' : '0'}`;

  const handleDownloadPng = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;

    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `bingo-qr-sala-${gameId}.png`;
    link.click();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(joinUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea clipboard
    }
  };

  return (
    <div className={`bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl text-center break-inside-avoid print:break-inside-avoid print:border-black print:shadow-none ${compact ? 'p-5' : 'p-6 sm:p-8 max-w-md mx-auto'}`}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300 text-xs font-black uppercase tracking-wider mb-3 print:border print:border-black print:text-black print:bg-white">
        <QrCode className="w-3.5 h-3.5" /> QR Único de Mesa
      </div>

      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white print:text-black">
        ¡Escaneá y Jugá al Bingo Musical!
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 mb-5 print:text-black">
        Cada invitado recibe su propio cartón único automáticamente.
      </p>

      <div
        ref={qrWrapperRef}
        className="inline-block bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-inner print:border-black"
      >
        <QRCodeCanvas
          value={joinUrl}
          size={compact ? 160 : 200}
          level="M"
          includeMargin
        />
      </div>

      <div className="mt-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest print:text-black">
        Sala: <span className="text-slate-900 dark:text-white print:text-black">{gameId}</span>
      </div>

      {claimedCount !== null && totalCards !== null && (
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200 dark:border-cyan-700/60 text-cyan-700 dark:text-cyan-300 text-xs font-black no-print">
          <Users className="w-3.5 h-3.5" />
          Cartones reclamados: {claimedCount} / {totalCards}
        </div>
      )}

      <div className="mt-5 flex flex-wrap justify-center gap-2 no-print">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-cyan-500 hover:opacity-90 text-white text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-sm transition-opacity"
        >
          <Download className="w-4 h-4" /> Descargar PNG
        </button>
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          {copied ? '¡Copiado!' : 'Copiar Link'}
        </button>
      </div>
    </div>
  );
}
