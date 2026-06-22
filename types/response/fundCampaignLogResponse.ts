import { fundActions } from "../fundActions";
import { fundReceivers } from "../fundReceivers";
import { ApiResponse } from "./ApiResponse";

export interface fundCampaignLogs {
    id: string;
    amount: number;
    fundAction: fundActions;
    description: string | null;
    fundReceiver: fundReceivers;
    txHash: string | null;
    createdAt: string;
}

export interface fundCampaignLogResponse extends ApiResponse<fundCampaignLogs[]> {
    result: fundCampaignLogs[] | null;
}