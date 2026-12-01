/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Content-Security-Policy (프로덕션 빌드에만 주입).
 * 개발 서버는 HMR용 인라인 스크립트·웹소켓을 쓰므로 적용하지 않는다.
 * 실제 API(Supabase 등)를 붙일 때는 connect-src 에 해당 도메인을 추가한다.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  // React의 style 속성(파형 애니메이션 시간, 진행 바 너비)과 CDN 글꼴 CSS
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com",
  "font-src 'self' https://cdn.jsdelivr.net https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function cspPlugin(): Plugin {
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    // './' : GitHub Pages 하위 경로(/modu/)와 HashRouter 에서 그대로 동작.
    // Cloudflare Pages + BrowserRouter 로 옮길 때는 VITE_BASE=/ 로 빌드한다.
    base: env.VITE_BASE || './',
    plugins: [react(), cspPlugin()],
    build: {
      // 원본 PNG(약 2MB)를 그대로 쓰므로 경고 기준만 조정
      assetsInlineLimit: 4096,
      chunkSizeWarningLimit: 600,
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: { modules: { classNameStrategy: 'non-scoped' } },
      restoreMocks: true,
    },
  };
});
