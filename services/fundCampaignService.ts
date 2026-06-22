import { fundCampaignLogResponse } from "@/types/response/fundCampaignLogResponse";
import { FundCampaignResponse } from "@/types/response/fundCampaignResponse";

import { authService } from "./authService";
import { createFundCampaignLogRequest } from "@/types/request/createFundCampaignLogRequest";

const API_BASE_URL = 'https://primary-current-dassie.ngrok-free.app';

class FundCampaignService{
    async getAllMyFundCampaigns(): Promise<FundCampaignResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/fundcampaigns/own`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authService.getToken()}`,
                },
            });
            if (!response.ok) {
                const errorData: FundCampaignResponse = await response.json();
                return errorData;
            }
            const data: FundCampaignResponse = await response.json();
            return data;
        } catch (error) {
            throw new Error('Failed to fetch fund campaigns');
        }
        
    }

    async getAllFundCampaignLogs(campaignId: string): Promise<fundCampaignLogResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/fundcampaigns/get-all-logs/${campaignId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authService.getToken()}`,
                },
            });
            if (!response.ok) {
                const errorData: fundCampaignLogResponse = await response.json();
                return errorData;
            }
            const data: fundCampaignLogResponse = await response.json();
            return data;
        } catch (error) {
            throw new Error('Failed to fetch fund campaign logs');
        }
    }

    async createLog(createFundCampaignRequest: createFundCampaignLogRequest): Promise<string> {
        try {
            const response = await fetch(`${API_BASE_URL}/fundcampaigns/create-log`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authService.getToken()}`,
                },
                body: JSON.stringify(createFundCampaignRequest),
            });
            if (!response.ok) {
                const errorData: string = await response.json();
                return errorData;
            }
            const data: string = await response.json();
            return data;
        } catch (error) {
            throw new Error('Failed to create fund campaign');
        }
    }
}
export const fundCampaignService = new FundCampaignService();