import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../app/routes';

/** 실제 라우트 구성 그대로 특정 주소를 렌더링한다 */
export function renderRoute(path: string, options: { fakeTimers?: boolean } = {}) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const user = userEvent.setup(options.fakeTimers ? { advanceTimers: (ms) => vi.advanceTimersByTime(ms) } : {});
  const view = render(<RouterProvider router={router} />);
  return { router, user, ...view };
}
