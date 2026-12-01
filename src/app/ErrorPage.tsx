import { isRouteErrorResponse, useRouteError } from 'react-router';
import { ButtonLink } from '../components/ui/Button';
import { PATHS } from '../config/routes';
import styles from '../features/onboarding/OnboardingStage.module.css';

/** 라우트 오류(데이터 불러오기 실패 등) 시 보여주는 화면. 내부 오류 내용은 노출하지 않는다. */
export function ErrorPage() {
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main id="main" className={styles.stage}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: 12 }}>
        {notFound ? '페이지를 찾을 수 없습니다' : '일시적인 문제가 발생했습니다'}
      </h1>
      <p style={{ color: 'var(--text-variant)', marginBottom: 28 }}>잠시 후 다시 시도하시거나 처음 화면으로 돌아가 주세요.</p>
      <ButtonLink to={PATHS.interview} variant="lg">
        처음으로
      </ButtonLink>
    </main>
  );
}
