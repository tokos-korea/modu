/**
 * 아직 구현되지 않은 기능의 버튼에서 호출한다.
 * 실제로 동작하는 것처럼 보이지 않도록 원본과 같은 안내를 띄운다.
 */
export const PROTOTYPE_NOTICE = '프로토타입 화면입니다.';

export function notifyPrototype(): void {
  window.alert(PROTOTYPE_NOTICE);
}
