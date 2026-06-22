import { campaigns } from "../campaigns";
import { ApiResponse } from "./ApiResponse";

interface FundCampaigns{
    id: string;
    campaign: campaigns;
    balance: number;
    txHash: string;
}

interface FundCampaignResponse extends ApiResponse<FundCampaigns[]> {
    result: FundCampaigns[];
}

export type { FundCampaignResponse, FundCampaigns };

