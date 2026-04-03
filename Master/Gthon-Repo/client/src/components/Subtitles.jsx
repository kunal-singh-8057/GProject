import React, { useEffect, useState } from 'react';

const brailleMap = {
  a: '⠁', b: '⠃', c: '⠉', d: '⠙', e: '⠑',
  f: '⠋', g: '⠛', h: '⠓', i: '⠊', j: '⠚',
  k: '⠅', l: '⠇', m: '⠍', n: '⠝', o: '⠕',
  p: '⠏', q: '⠟', r: '⠗', s: '⠎', t: '⠞',
  u: '⠥', v: '⠧', w: '⠺', x: '⠭', y: '⠽',
  z: '⠵', ' ': ' ',
  0: '⠴', 1: '⠂', 2: '⠆', 3: '⠒', 4: '⠲',
  5: '⠢', 6: '⠖', 7: '⠶', 8: '⠦', 9: '⠔',
  '.': '⠲', ',': '⠂', '!': '⠖', '?': '⠦',
  '-': '⠤', ':': '⠱', ';': '⠰', "'": '⠄',
};

const Subtitles = () => {
  const sampleText = 'Twin Alumina connects hearts and minds.';
  const [brailleText, setBrailleText] = useState('');
  const brailleConverted = sampleText
    .toLowerCase()
    .split('')
    .map(char => brailleMap[char] || '⍰');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setBrailleText(prev => prev + brailleConverted[i]);
      i++;
      if (i >= brailleConverted.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="subtitle-container">
      <p className="braille-text">{brailleText}</p>
      <style jsx>{`
        .subtitle-container {
          font-family: 'Courier New', monospace;
          font-size: 1.5rem;
          padding: 1rem;
          background: #f4f4f4;
          border-radius: 8px;
          max-width: 600px;
          margin: 2rem auto;
          text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .braille-text {
          white-space: pre-wrap;
          word-break: break-word;
          animation: fadeIn 0.3s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Subtitles;