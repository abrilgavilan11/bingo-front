import { themes, applyEcoInk } from '../utils/themes';
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from 'framer-motion';

export default function BingoCard({ card, gridSize, themeId, ecoInk, gameId }) {
  const is4x4 = gridSize === 16;
  const colsClass = is4x4 ? 'grid-cols-4' : 'grid-cols-3';

  let activeTheme = themes[themeId] || themes['minimal'];
  
  if (ecoInk) {
    activeTheme = applyEcoInk(activeTheme);
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bingo-card break-inside-avoid print:break-inside-avoid mb-8 print:mb-4 w-full max-w-sm mx-auto shadow-lg hover:shadow-2xl transition-shadow ${activeTheme.container}`}
    >
      <div className={`text-center ${activeTheme.header}`}>
        Bingo Musical
        <div className="text-xs font-normal opacity-80 mt-1">
          {card.id}
        </div>
      </div>

      <div className={`grid ${colsClass} ${activeTheme.grid}`}>
        {card.tracks.map((track, idx) => (
          <div key={idx} className={activeTheme.cell}>
            {track.trackNumber != null && (
              <div>
                <span className={activeTheme.trackNumber}>#{track.trackNumber}</span>
              </div>
            )}
            <div className="line-clamp-3">
              <p className={`${activeTheme.title} line-clamp-2`}>{track.title}</p>
              <p className={`${activeTheme.artist} truncate`}>{track.artist}</p>
            </div>
          </div>
        ))}
      </div>
      
      {gameId && (
        <div className={`mt-2 p-2 flex items-center justify-between border-t-2 ${activeTheme.container.includes('border-black') ? 'border-black' : 'border-current opacity-70'}`}>
          <div className="text-[10px] leading-tight font-medium max-w-[60%]">
            ¿Preferís jugar digital?<br/>
            Escaneá este código para abrir tu cartón en el celu.
          </div>
          <div className="bg-white p-1 rounded">
            <QRCodeCanvas 
              value={`${window.location.origin}/play/${gameId}/${card.id}?theme=${themeId}&eco=${ecoInk ? '1' : '0'}`}
              size={50}
              level={"M"}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
