import type { IncomingMessage, ServerResponse } from 'http';

interface SignalPayload {
  name?: string;
  email?: string;
  message?: string;
}

function readJsonBody(req: IncomingMessage): Promise<SignalPayload> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as SignalPayload) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(
  req: IncomingMessage & { body?: SignalPayload; method?: string },
  res: ServerResponse
) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
    return;
  }

  try {
    const payload =
      req.body && typeof req.body === 'object' ? req.body : await readJsonBody(req);
    const name = (payload.name ?? '').trim();
    const email = (payload.email ?? '').trim();
    const message = (payload.message ?? '').trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 2) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          ok: false,
          message: 'Please provide a valid name, email, and message.',
        })
      );
      return;
    }

    const upstream = await fetch('https://formsubmit.co/ajax/bachtruong29062005@gmail.com', {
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
    });

    const data = (await upstream.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    const succeeded = upstream.ok && (data?.success === true || data?.success === 'true');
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
}
