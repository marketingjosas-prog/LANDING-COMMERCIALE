import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Editor testi dal vivo (solo server locale, mai nel build).
 * Aprendo /vendi-locale?edit=1 si può cliccare su un testo e riscriverlo:
 * la modifica viene salvata nei file di src/vendi-locale.
 */
function liveTextEditor(): Plugin {
  const dir = path.resolve(__dirname, 'src/vendi-locale');
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const clean = (s: string) =>
    s
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/'/g, '’')
      .replace(/(^|[\s(])"/g, '$1“')
      .replace(/"/g, '”')
      .replace(/\s+/g, ' ')
      .trim();

  return {
    name: 'live-text-editor',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__edit-text', (req, res) => {
        const send = (code: number, obj: unknown) => {
          res.statusCode = code;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(obj));
        };
        const ip = req.socket.remoteAddress || '';
        if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(ip)) return send(403, { status: 'forbidden' });
        if (req.method !== 'POST') return send(405, { status: 'method' });

        let body = '';
        req.on('data', (c) => {
          body += c;
          if (body.length > 100000) req.destroy();
        });
        req.on('end', () => {
          try {
            const data = JSON.parse(body);
            const oldText = String(data.old ?? '').trim();
            const newText = clean(String(data.new ?? ''));
            if (!oldText || !newText) return send(200, { status: 'empty' });
            if (/[<>{}\\`]/.test(newText)) return send(200, { status: 'chars' });

            const re = new RegExp(
              `(?<=['"\`>}\\n]\\s*)${oldText.split(/\s+/).map(esc).join('\\s+')}(?=\\s*['"\`<{\\n]|\\s*$)`,
              'g',
            );
            let count = 0;
            const files = fs.readdirSync(dir).filter((f) => /\.tsx?$/.test(f));
            for (const f of files) {
              const file = path.join(dir, f);
              const src = fs.readFileSync(file, 'utf8');
              const m = src.match(re);
              if (!m) continue;
              count += m.length;
              fs.writeFileSync(file, src.replace(re, () => newText));
            }
            send(200, count ? { status: 'ok', count, text: newText } : { status: 'notfound' });
          } catch (e) {
            send(200, { status: 'error', message: String(e) });
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), liveTextEditor()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 3000,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: true,
  },
});
