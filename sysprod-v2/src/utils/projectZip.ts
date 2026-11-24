// ─── Gerador de Projeto Modularizado (.ZIP para Vercel / Google Sites) ───────
export function buildModularProjectFiles(catalogoAtual = {}) {
  return [
    {
      path: 'package.json',
      content: JSON.stringify(
        {
          name: 'sysprod-v2',
          private: true,
          version: '2.0.0',
          type: 'module',
          scripts: {
            dev: 'vite',
            build: 'vite build',
            preview: 'vite preview',
          },
          dependencies: {
            'framer-motion': '^11.11.17',
            'lucide-react': '^0.460.0',
            react: '^18.3.1',
            'react-dom': '^18.3.1',
            xlsx: '^0.18.5',
          },
          devDependencies: {
            '@types/react': '^18.3.12',
            '@types/react-dom': '^18.3.1',
            '@vitejs/plugin-react': '^4.3.4',
            autoprefixer: '^10.4.20',
            postcss: '^8.4.49',
            tailwindcss: '^3.4.15',
            typescript: '^5.6.3',
            vite: '^5.4.11',
          },
        },
        null,
        2
      ),
    },
    {
      path: 'vercel.json',
      content: JSON.stringify(
        {
          rewrites: [{ source: '/(.*)', destination: '/index.html' }],
          headers: [
            {
              source: '/(.*)',
              headers: [
                { key: 'X-Frame-Options', value: 'ALLOWALL' },
                { key: 'Content-Security-Policy', value: 'frame-ancestors *' },
              ],
            },
          ],
        },
        null,
        2
      ),
    },
    {
      path: 'vite.config.ts',
      content: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`,
    },
    {
      path: 'tsconfig.json',
      content: JSON.stringify(
        {
          compilerOptions: {
            target: 'ES2020',
            useDefineForClassFields: true,
            lib: ['ES2020', 'DOM', 'DOM.Iterable'],
            module: 'ESNext',
            skipLibCheck: true,
            moduleResolution: 'bundler',
            allowImportingTsExtensions: true,
            isolatedModules: true,
            moduleDetection: 'force',
            noEmit: true,
            jsx: 'react-jsx',
          },
          include: ['src'],
        },
        null,
        2
      ),
    },
    {
      path: 'src/types/production.ts',
      content: `export type UserRole = 'manuseio' | 'operador' | 'gestao_pintura' | null;

export interface CatalogoPeca {
  descricao: string;
  modelo: string;
  equipamento: string;
  qtdEquipamento: string;
  descLinha2?: string;
  imagem?: string;
}

export interface ItemFila {
  id: string;
  partNumber: string;
  quantidade: number;
  dataHora: string;
  status: string;
}

export interface ItemPintado {
  id: string;
  codigo: string;
  partNumber: string;
  quantidade: number;
  dataPintura: string;
  horaPintura: string;
  dataValidade: string;
  impresso: boolean;
}
`,
    },
    {
      path: 'src/utils/zplGenerator.ts',
      content: `import { CatalogoPeca, ItemPintado } from '../types/production';

export function gerarZplDuplo(
  pecaEsquerda: ItemPintado,
  pecaDireita: ItemPintado | null,
  catalogo: Record<string, CatalogoPeca>
): string {
  const peca = pecaEsquerda;
  const info = catalogo[peca.partNumber] || {
    descricao: 'PECA NAO CATALOGADA',
    modelo: 'PADRAO',
    descLinha2: '',
  };
  return \`^XA
^CI28
^FT088,130^A0B,020,020^FD\${peca.dataPintura}^FS
^FT115,130^A0B,020,020^FD\${peca.horaPintura}^FS
^FT142,130^A0B,020,020^FDCOD:\${peca.codigo}^FS
^FO005,080^B3B,N,050,N^FD\${peca.partNumber}^FS
^FT098,470^A0B,035,035^FDP/N# ^FS
^FT098,390^A0B,050,057^FD\${peca.partNumber}^FS
^FT140,470^A0B,025,025^FDQuant/Cant/Qty:^FS
^FT140,300^A0B,050,057^FD1^FS
^FT167,470^A0B,022,022^FD\${info.descricao}^FS
^FT188,470^A0B,022,022^FD\${info.modelo}^FS
^FT210,470^A0B,022,022^FD\${info.descLinha2 || ''}^FS
^PQ\${peca.quantidade}^FS
^XZ\`;
}
`,
    },
    {
      path: 'src/App.tsx',
      content: `import React, { useState } from 'react';
import bancoInicial from './data/bancoDadosPecas.json';
import { CatalogoPeca } from './types/production';

export default function App() {
  const [catalogo] = useState<Record<string, CatalogoPeca>>(bancoInicial as Record<string, CatalogoPeca>);

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-200 p-8">
      <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-8">
        <h1 className="text-2xl font-bold text-white mb-2">SysProd V2</h1>
        <p className="text-slate-400 text-sm mb-6">
          Banco de dados carregado de <code className="text-blue-400">src/data/bancoDadosPecas.json</code> ({Object.keys(catalogo).length} peças).
        </p>
      </div>
    </div>
  );
}
`,
    },
    {
      path: 'README.md',
      content: `# SysProd V2

Projeto estruturado em React + TypeScript + Tailwind CSS + Framer Motion pronto para deploy na Vercel ou incorporação no Google Sites.

## Como usar seu Excel como Banco de Dados
1. No painel, acesse **Banco de Dados (Excel)** e importe sua planilha \`.xlsx\`, \`.xls\` ou \`.csv\`.
2. Clique em **Exportar JSON do Projeto** e substitua o arquivo \`src/data/bancoDadosPecas.json\`.
3. Suba o projeto na Vercel (\`npm install && npm run build\`).
`,
    },
  ];
}

// ─── Utilitário para gerar .ZIP sem dependências externas ──────────────────
export function createZipBlob(files) {
  const encoder = new TextEncoder();
  const fileEntries = [];
  let offset = 0;

  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[i] = c;
  }

  const crc32 = (buf) => {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };

  for (const file of files) {
    const nameBytes = encoder.encode(file.path);
    const dataBytes = encoder.encode(file.content);
    const crc = crc32(dataBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const view = new DataView(localHeader.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0x0800, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, dataBytes.length, true);
    view.setUint32(22, dataBytes.length, true);
    view.setUint16(26, nameBytes.length, true);
    view.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    fileEntries.push({ nameBytes, dataBytes, localHeader, crc, offset });
    offset += localHeader.length + dataBytes.length;
  }

  const centralHeaders = [];
  let centralSize = 0;
  for (const entry of fileEntries) {
    const ch = new Uint8Array(46 + entry.nameBytes.length);
    const view = new DataView(ch.buffer);
    view.setUint32(0, 0x02014b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 20, true);
    view.setUint16(8, 0x0800, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint16(14, 0, true);
    view.setUint32(16, entry.crc, true);
    view.setUint32(20, entry.dataBytes.length, true);
    view.setUint32(24, entry.dataBytes.length, true);
    view.setUint16(28, entry.nameBytes.length, true);
    view.setUint16(30, 0, true);
    view.setUint16(32, 0, true);
    view.setUint16(34, 0, true);
    view.setUint16(36, 0, true);
    view.setUint32(38, 0, true);
    view.setUint32(42, entry.offset, true);
    ch.set(entry.nameBytes, 46);
    centralHeaders.push(ch);
    centralSize += ch.length;
  }

  const eocd = new Uint8Array(22);
  const eocdView = new DataView(eocd.buffer);
  eocdView.setUint32(0, 0x06054b50, true);
  eocdView.setUint16(4, 0, true);
  eocdView.setUint16(6, 0, true);
  eocdView.setUint16(8, fileEntries.length, true);
  eocdView.setUint16(10, fileEntries.length, true);
  eocdView.setUint32(12, centralSize, true);
  eocdView.setUint32(16, offset, true);
  eocdView.setUint16(20, 0, true);

  const parts = [];
  for (const entry of fileEntries) {
    parts.push(entry.localHeader, entry.dataBytes);
  }
  for (const ch of centralHeaders) {
    parts.push(ch);
  }
  parts.push(eocd);

  return new Blob(parts, { type: 'application/zip' });
}
