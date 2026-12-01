/** className 결합 도우미 (falsy 값은 무시) */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(' ');
}
