export interface createFundCampaignLogRequest {
    fundCampaignId: string;
    action: string;
    amount: number;
    receiver: string;
    description: string | null;
}