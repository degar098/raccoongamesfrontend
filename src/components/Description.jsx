import { useState } from 'react';


function Description({ text, className = '' }) {
  const [expanded, setExpanded] = useState(false);
  if (!text?.trim()) return null;

  const isLong = text.trim().length > 120;

  return (
    <div className={className}>
      <p className={`text-sm text-zinc-300 whitespace-pre-line break-words ${isLong && !expanded ? 'line-clamp-3' : ''}`}>
        {text.trim()}
      </p>
      {
        isLong && (
          <button type='button'
                  className='text-xs text-sky-400 hover:text-sky-300 hover:underline mt-1'
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
          >
            { expanded ? 'Ver menos' : 'Ver más' }
          </button>
        )
      }
    </div>
  )
}

export default Description
