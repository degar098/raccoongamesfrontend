import { useState } from 'react';
import { useIdioma } from '../i18n/IdiomaContext';


function Description({ text, className = '' }) {
  const { t } = useIdioma();
  const [expanded, setExpanded] = useState(false);
  if (!text?.trim()) return null;

  const isLong = text.trim().length > 120;

  return (
    <div className={className}>
      <p className={`text-sm text-suave whitespace-pre-line break-words ${isLong && !expanded ? 'line-clamp-3' : ''}`}>
        {text.trim()}
      </p>
      {
        isLong && (
          <button type='button'
                  className='enlace mt-1 text-sm'
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
          >
            { expanded ? t.catalogo.verMenos : t.catalogo.verMas }
          </button>
        )
      }
    </div>
  )
}

export default Description
