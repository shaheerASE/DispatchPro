import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Megaphone } from 'lucide-react';
import { useCampaigns } from '../hooks/useCampaigns';
import CampaignCard from '../components/campaigns/CampaignCard';
import CreateCampaignModal from '../components/campaigns/CreateCampaignModal';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { SkeletonCard } from '../components/ui/Skeleton';

export default function CampaignsPage() {
  const { data: campaigns, isLoading } = useCampaigns();
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Campaigns</h1>
          {campaigns && (
            <p className="text-sm text-text-secondary mt-0.5">
              {campaigns.length} campaign{campaigns.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          New Campaign
        </Button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : !campaigns?.length ? (
        <EmptyState
          icon={Megaphone}
          title="No campaigns yet"
          description="Create your first outbound campaign to start reaching leads at scale."
          action={
            <Button variant="primary" onClick={() => setModalOpen(true)}>
              <Plus size={16} />
              Create Campaign
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {campaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onClick={() => navigate(`/campaigns/${campaign.id}`)}
            />
          ))}
        </div>
      )}

      <CreateCampaignModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
