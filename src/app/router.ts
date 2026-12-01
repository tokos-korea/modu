import { createBrowserRouter, createHashRouter } from 'react-router';
import { ENV } from '../config/env';
import { routes } from './routes';

/**
 * hash    : 주소가 /#/home 형태. 서버 설정 없이 새로고침해도 404 가 나지 않는다 (GitHub Pages).
 * browser : 주소가 /home 형태. 모든 경로를 index.html 로 돌려주는 호스팅에서만 사용 (Cloudflare Pages 등).
 */
export const router = ENV.routerMode === 'browser' ? createBrowserRouter(routes) : createHashRouter(routes);
