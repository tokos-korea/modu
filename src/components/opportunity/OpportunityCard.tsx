import { useId } from 'react';
import { notifyPrototype } from '../../lib/prototype';
import { cx } from '../../lib/cx';
import type { Opportunity } from '../../types/domain';
import { Button } from '../ui/Button';
import styles from './OpportunityCard.module.css';

const COPY = {
  mission: { fitLabel: '경험 적합도', action: '수락하기' },
  team: { fitLabel: '팀 적합도', action: '팀 합류하기' },
} as const;

function TeamRoster({ members, openSlots }: { members: string[]; openSlots: number }) {
  return (
    <div className={styles.roster}>
      <span className="sr-only">
        확정 {members.length}명, 남은 자리 {openSlots}개
      </span>
      {members.map((initial, index) => (
        <div key={`${initial}-${index}`} className={styles.face} aria-hidden="true">
          {initial}
        </div>
      ))}
      <div className={cx(styles.face, styles.faceEmpty)} aria-hidden="true">
        +{openSlots}
      </div>
    </div>
  );
}

/** 개인 미션 · 팀 프로젝트 공통 상세 카드 */
export function OpportunityCard({ item }: { item: Opportunity }) {
  const titleId = useId();
  const copy = COPY[item.kind];

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.main}>
        <div className={styles.org}>{item.organization}</div>
        <h2 id={titleId}>{item.title}</h2>
        <p className={styles.description}>{item.description}</p>
        <div className={styles.meta}>
          {item.meta.map((meta) => (
            <span key={meta.label}>
              {meta.label} <b>{meta.value}</b>
            </span>
          ))}
        </div>
        {item.kind === 'mission' ? (
          <ul className={styles.chips} aria-label="관련 경험">
            {item.chips.map((chip) => (
              <li key={chip.label} className={cx(styles.chip, chip.matched && styles.chipOn)}>
                {chip.label}
                {chip.matched && <span className="sr-only"> (내 경험과 일치)</span>}
              </li>
            ))}
          </ul>
        ) : (
          <TeamRoster members={item.confirmedMembers} openSlots={item.openSlots} />
        )}
      </div>
      <div className={styles.side}>
        <div className={styles.big}>{item.fitScore}%</div>
        <div className={styles.label}>{copy.fitLabel}</div>
        <Button variant="fill" onClick={notifyPrototype} aria-describedby={titleId}>
          {copy.action}
        </Button>
      </div>
    </article>
  );
}

export function OpportunityList({ items }: { items: Opportunity[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <OpportunityCard key={item.id} item={item} />
      ))}
    </div>
  );
}
