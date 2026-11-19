import React from 'react';

const CODE39_MAP: Record<string, string> = {
  '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn',
  '4': 'nnnwwnnnw', '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw',
  '8': 'wnnwnnwnn', '9': 'nnwwnnwnn', 'A': 'wnnnnwnnw', 'B': 'nnwnnwnnw',
  'C': 'wnwnnwnnn', 'D': 'nnnnwwnnw', 'E': 'wnnnwwnnn', 'F': 'nnwnwwnnn',
  'G': 'nnnnnwwnw', 'H': 'wnnnnwwnn', 'I': 'nnwnnwwnn', 'J': 'nnnnwwwnn',
  'K': 'wnnnnnnww', 'L': 'nnwnnnnww', 'M': 'wnwnnnnwn', 'N': 'nnnnwnnww',
  'O': 'wnnnwnnwn', 'P': 'nnwnwnnwn', 'Q': 'nnnnnnwww', 'R': 'wnnnnnwwn',
  'S': 'nnwnnnwwn', 'T': 'nnnnwnwwn', 'U': 'wwnnnnnnw', 'V': 'nwwnnnnnw',
  'W': 'wwwnnnnnn', 'X': 'nwnnwnnnw', 'Y': 'wwnnwnnnn', 'Z': 'nwwnwnnnn',
  '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '*': 'nwnnwnwnn',
};

interface Code39BarcodeProps {
  value: string;
  height?: number;
}

export function Code39Barcode({ value, height = 38 }: Code39BarcodeProps) {
  const encoded = `*${String(value || '').toUpperCase().replace(/[^0-9A-Z\-. ]/g, '')}*`;
  const bars: React.ReactNode[] = [];
  let currentX = 0;
  const narrow = 1.6;
  const wide = 3.8;

  for (let i = 0; i < encoded.length; i++) {
    const pattern = CODE39_MAP[encoded[i]] || CODE39_MAP['0'];
    for (let j = 0; j < pattern.length; j++) {
      const w = pattern[j] === 'w' ? wide : narrow;
      if (j % 2 === 0) {
        bars.push(<rect key={`${i}-${j}`} x={currentX} y={0} width={w} height={height} fill="#000" />);
      }
      currentX += w;
    }
    currentX += narrow;
  }

  return (
    <svg viewBox={`0 0 ${Math.max(currentX, 10)} ${height}`} className="w-full h-full" preserveAspectRatio="none">
      {bars}
    </svg>
  );
}
