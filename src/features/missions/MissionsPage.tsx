import { useMissionsData } from '../../app/routeData';
import { PageContainer, PageHeader } from '../../components/layout/Page';
import { OpportunityList } from '../../components/opportunity/OpportunityCard';
import { OpportunitySummary } from '../../components/opportunity/OpportunitySummary';

/** 개인 미션 상세 (현재 시연용 추천 목록, '수락하기'는 미구현) */
export function MissionsPage() {
  const { missions } = useMissionsData();
  return (
    <PageContainer>
      <PageHeader
        title="개인 미션"
        description="공고를 찾아다니지 않으셔도 됩니다. 회원님의 경험자산과 활동 기록을 바탕으로 AI가 적합도를 계산해 골라둔 미션입니다."
        aside={<OpportunitySummary items={missions} countLabel="추천 미션" />}
      />
      <OpportunityList items={missions} />
    </PageContainer>
  );
}
