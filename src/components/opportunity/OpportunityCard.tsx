import { useId } from 'react';
import { notifyPrototype } from '../../lib/prototype';
import { cx } from '../../lib/cx';
import { teamFillPercent } from '../../lib/team';
import type { MetaItem, Opportunity, TeamProject } from '../../types/domain';
import { Button } from '../ui/Button';
import { Icon, type IconName } from '../ui/Icon';
import { FitGauge } from './FitGauge';
import styles from './OpportunityCard.module.css';

const COPY = {
  mission: { fitLabel: '경험 적합도', action: '수락하기' },
  team: { fitLabel: '팀 적합도', action: '팀 합류하기' },
} as const;

/** 정보 칸의 이름(label)에 맞는 아이콘 */
const META_ICONS: Record<string, IconName> = {
  소요: 'clock',
  기간: 'clock',
  방식: 'chat',
  장소: 'pin',
  마감: 'calendar',
  모집: 'people',
  팀: 'people',
  보조: 'info',
  교육: 'school',
  역할: 'edit',
  권리: 'shield',
  저작권: 'shield',
};

function MetaTiles({ items }: { items: MetaItem[] }) {
  return (
    <dl className={styles.meta}>
      {items.map((meta) => (
        <div key={meta.label} className={cx(styles.metaTile, meta.label === '마감' && styles.metaDue)}>
          <dt>
            <Icon name={META_ICONS[meta.label] ?? 'info'} size={18} />
            {meta.label}
          </dt>
          <dd>{meta.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function TeamRoster({ team }: { team: TeamProject }) {
  const percent = teamFillPercent(team);
  return (
    <div className={styles.rosterRow}>
      <span className={styles.rosterLabel}>합류 회원</span>
      <div className={styles.roster} aria-hidden="true">
        {team.confirmedMembers.map((initial, index) => (
          <span key={`${initial}-${index}`} className={styles.face}>
            {initial}
          </span>
        ))}
        <span className={cx(styles.face, styles.faceEmpty)}>+{team.openSlots}</span>
      </div>
      <span className={styles.rosterNote}>{team.openSlots}자리 남음</span>
      <span className="sr-only">
        확정 {team.confirmedMembers.length}명, 남은 자리 {team.openSlots}개, 충원율 {percent}%
      </span>
      <div className={styles.progress} aria-hidden="true">
        <span className={styles.progressBar}>
          <i style={{ width: `${percent}%` }} />
        </span>
        <b>{percent}%</b>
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
        <span className={styles.org}>{item.organization}</span>
        <h2 id={titleId}>{item.title}</h2>
        <p className={styles.description}>{item.description}</p>
        <MetaTiles items={item.meta} />
        {item.kind === 'mission' ? (
          <ul className={styles.chips} aria-label="관련 경험">
            {item.chips.map((chip) => (
              <li key={chip.label} className={cx(styles.chip, chip.matched && styles.chipOn)}>
                {chip.matched && <span aria-hidden="true"># </span>}
                {chip.label}
                {chip.matched && <span className="sr-only"> (내 경험과 일치)</span>}
              </li>
            ))}
          </ul>
        ) : (
          <TeamRoster team={item} />
        )}
      </div>
      <div className={cx(styles.side, item.kind === 'team' && styles.sideTinted)}>
        <div className={styles.score}>
          <FitGauge value={item.fitScore} label={copy.fitLabel} size={84} />
          <span className={styles.scoreLabel}>{copy.fitLabel}</span>
        </div>
        <Button variant="primary" onClick={notifyPrototype} aria-describedby={titleId} className={styles.action}>
          {copy.action}
          <Icon name={item.kind === 'team' ? 'arrowRight' : 'chevronRight'} size={18} />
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
