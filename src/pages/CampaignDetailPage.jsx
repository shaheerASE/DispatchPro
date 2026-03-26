import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCampaign, useCampaignLeads } from '../hooks/useCampaigns';
import CampaignDetail from '../components/campaigns/CampaignDetail';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-4 w-64" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-48 rounded-xl" />
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

export default function CampaignDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: campaign, isLoading: loadingCampaign } = useCampaign(id);
  const { data: campaignLeads, isLoading: loadingLeads } = useCampaignLeads(id);

  const isLoading = loadingCampaign || loadingLeads;

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate('/campaigns')}
        className="gap-1.5"
      >
        <ArrowLeft size={16} />
        Back to Campaigns
      </Button>

      {isLoading || !campaign ? (
        <DetailSkeleton />
      ) : (
        <CampaignDetail campaign={campaign} campaignLeads={campaignLeads || []} />
      )}
    </div>
  );
}
