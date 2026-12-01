import { useTeamsData } from '../../app/routeData';
import { PageContainer, PageHeader } from '../../components/layout/Page';
import { OpportunityList } from '../../components/opportunity/OpportunityCard';
import { OpportunitySummary } from '../../components/opportunity/OpportunitySummary';

/** 팀 프로젝트 상세 (현재 시연용 추천 목록, '팀 합류하기'는 미구현) */
export function TeamsPage() {
  const { teams } = useTeamsData();
  return (
    <PageContainer>
      <PageHeader
        title="팀 프로젝트"
        description="혼자서는 맡기 어려운 규모의 과제를, 경험이 비슷하거나 서로 보완되는 분들이 한 팀으로 수행합니다. 팀 구성은 AI가 제안하고 참여는 회원님이 결정하십니다."
        aside={<OpportunitySummary items={teams} countLabel="추천 프로젝트" />}
      />
      <OpportunityList items={teams} />
    </PageContainer>
  );
}
