import { createFundCampaignLogRequest } from "@/types/request/createFundCampaignLogRequest";
import { useState } from "react";
import { fundCampaignService } from "../services/fundCampaignService";
import { fundCampaignLogs } from "../types/response/fundCampaignLogResponse";
import { FundCampaigns } from "../types/response/fundCampaignResponse";

interface FundCampaignState {
    fundCampaigns: FundCampaigns[];
    loading: boolean;
    error: string | null;
    fetchFundCampaigns: () => void;
    getAllFundCampaignLogs: (campaignId: string) => void;
    fundCampaignLogs: fundCampaignLogs[];
    createLog: (createFundCampaignRequest: createFundCampaignLogRequest) => void;
}

export const useFundCampaign = () => {
    const [fundCampaigns, setFundCampaigns] = useState<FundCampaigns[]>([]);
    const [fundCampaignLogs, setFundCampaignLogs] = useState<fundCampaignLogs[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);    

    const fetchFundCampaigns = async () => {
        try {
            const response = await fundCampaignService.getAllMyFundCampaigns();
            setFundCampaigns(response.result);
            setLoading(false);
        } catch (error) {
            setError(error as string);
            setLoading(false);
        }
    };

    const getAllFundCampaignLogs = async (campaignId: string) => {
        try {
            setLoading(true);
            const response = await fundCampaignService.getAllFundCampaignLogs(campaignId);
            setFundCampaignLogs(response.result || []);
            setLoading(false);
        } catch (error) {
            setError(error as string);
            setLoading(false);
        }
    };

    const createLog = async (createFundCampaignRequest: createFundCampaignLogRequest) => {
        try {
            setLoading(true);
            const response = await fundCampaignService.createLog(createFundCampaignRequest);
            setLoading(false);
            return response;
        } catch (error) {
            setError(error as string);
            setLoading(false);
        }
    };

    return { fundCampaigns, loading, error, fetchFundCampaigns, getAllFundCampaignLogs, fundCampaignLogs, createLog };
}