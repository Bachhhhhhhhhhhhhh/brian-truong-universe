import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function localSignalApiPlugin(): Plugin {
  return {
    name: 'local-signal-api',
    configureServer(server) {
      server.middlewares.use('/api/signal', (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
          return;
        }
        const chunks: Buffer[] = [];
        req.on('data', (c: Buffer) => chunks.push(c));
        req.on('end', async () => {
          try {
            const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}') as {
              name?: string;
              email?: string;
              message?: string;
            };
            const name = (payload.name ?? '').trim();
            const email = (payload.email ?? '').trim();
            const message = (payload.message ?? '').trim();

            const upstream = await fetch(
              'https://formsubmit.co/ajax/bachtruong29062005@gmail.com',
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Accept: 'application/json',
                  Origin: 'https://brian-truong-universe.vercel.app',
                  Referer: 'https://brian-truong-universe.vercel.app/',
                },
                body: JSON.stringify({
                  name,
                  email,
                  message,
                  _replyto: email,
                  _subject: `[Brian's Universe] New Signal from ${name}`,
                  _template: 'table',
                  _captcha: 'false',
                }),
              }
            );

            const data = (await upstream.json().catch(() => null)) as {
              success?: string | boolean;
              message?: string;
            } | null;

            const succeeded =
              upstream.ok && (data?.success === true || data?.success === 'true');
            if (!succeeded) {
              const msg = data?.message || 'Unable to deliver email right now.';
              const needsActivation = /activation/i.test(msg);
              res.statusCode = needsActivation ? 202 : 502;
              res.end(
                JSON.stringify({
                  ok: false,
                  needsActivation,
                  message: needsActivation
                    ? 'FormSubmit vừa gửi email kích hoạt tới bachtruong29062005@gmail.com — Bách chỉ cần mở Gmail bấm "Activate Form" 1 lần duy nhất, sau đó mọi tin nhắn sẽ vào thẳng hộp thư!'
                    : msg,
                })
              );
              return;
            }

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, message: 'Delivered' }));
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                ok: false,
                message: err instanceof Error ? err.message : 'Unexpected server error',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localSignalApiPlugin()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
