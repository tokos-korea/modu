/**
 * 원본(legacy/index.html) 비교 테스트용 정적 파일 서버. 외부 패키지 없이 Node 내장 모듈만 사용.
 * - 127.0.0.1 에만 바인딩 (외부 접근 차단)
 * - 저장소 루트 밖의 파일은 제공하지 않음 (경로 탈출 차단)
 * - /legacy/image/* 요청은 원본 이미지 폴더 /image/* 로 연결 (원본 HTML 을 수정하지 않기 위함)
 *
 * 사용: node scripts/serve-static.mjs [포트=4174]
 */
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORT = Number(process.argv[2] ?? 4174);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

createServer((req, res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    if (pathname.startsWith('/legacy/image/')) pathname = pathname.replace('/legacy/image/', '/image/');
    if (pathname.endsWith('/')) pathname += 'index.html';

    const file = resolve(ROOT, '.' + normalize(pathname));
    if (file !== ROOT && !file.startsWith(ROOT + sep)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    const stat = statSync(file, { throwIfNoEntry: false });
    if (!stat?.isFile()) {
      res.writeHead(404).end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
    });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(400).end('Bad request');
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`static server: http://127.0.0.1:${PORT}/ (root: ${join(ROOT)})`);
});
