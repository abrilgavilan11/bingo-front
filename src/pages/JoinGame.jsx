import { useEffect, useRef, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle, RotateCw } from 'lucide-react';
import { claimCard } from '../services/api';

export default function JoinGame() {
  const { gameId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [isFull, setIsFull] = useState(false);
  const claimingRef = useRef(false);

  const assignCard = async () => {
    const storageKey = `bingo-assigned-${gameId}`;
    const existingCardId = localStorage.getItem(storageKey);

    if (existingCardId) {
      navigate(`/play/${gameId}/${existingCardId}${location.search}`, { replace: true });
      return;
    }

    if (claimingRef.current) return;
    claimingRef.current = true;
    setError('');
    setIsFull(false);

    try {
      const data = await claimCard(gameId);
      localStorage.setItem(storageKey, data.cardId);
      navigate(`/play/${gameId}/${data.cardId}${location.search}`, { replace: true });
    } catch (err) {
      claimingRef.current = false;
      if (err.status === 409) {
        setIsFull(true);
      }
      setError(err.message || 'No se pudo asignar un cartón. Intentá de nuevo.');
    }
  };

  useEffect(() => {
    assignCard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameId]);

  if (error) {
    return (
      <div className="flex-1 p-4 flex items-center justify-center mt-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-8 max-w-md w-full text-center space-y-5"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-500 flex items-center justify-center">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            {isFull ? '¡Cupo completo!' : 'Ups, algo salió mal'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            {error}
          </p>
          {!isFull && (
            <button
              type="button"
              onClick={assignCard}
              className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-black uppercase tracking-wider py-3.5 rounded-xl shadow-md"
            >
              <RotateCw className="w-4 h-4" /> Reintentar
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 flex items-center justify-center mt-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-8 max-w-sm w-full text-center space-y-4"
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-500 text-white flex items-center justify-center animate-pulse">
          <Sparkles className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">
          Preparando tu cartón único...
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          En un segundo entramos a la sala <span className="font-bold">{gameId}</span>.
        </p>
      </motion.div>
    </div>
  );
}
