import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'lg' | 'gold' | 'primary' | 'line' | 'sm' | 'smSolid';

function variantClass(variant: ButtonVariant): string {
  return variant === 'smSolid' ? cx(styles.sm, styles.smSolid) : (styles[variant] ?? '');
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant: ButtonVariant };

export function Button({ variant, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cx(styles.base, variantClass(variant), className)} {...rest} />;
}

type ButtonLinkProps = LinkProps & { variant: ButtonVariant };

/** 화면 이동은 링크(<a>)가 의미상 맞으므로, 버튼 모양의 링크를 쓴다. */
export function ButtonLink({ variant, className, ...rest }: ButtonLinkProps) {
  return <Link className={cx(styles.base, variantClass(variant), className)} {...rest} />;
}
