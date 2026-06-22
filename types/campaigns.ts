import { campaignStatus } from './campaignStatus';
import { roles } from './roles';
import { userTypes } from './userType';
import { kycStatus } from './kycStatus';
import { users } from './users';
import { ApiResponse } from './response/ApiResponse';

interface campaignDetails {
    startDate: string;
    endDate: string;
    campaignDescription: string;
    avatar: string | null;
    imagePath: string[];
}

interface campaigns {
    id: string;
    title: string;
    targetAmount: number;
    currentAmount: number;
    campaignStatus: campaignStatus;
    user: users;
    campaignDetails: campaignDetails;
}

interface campaignResponse extends ApiResponse<campaigns[]> {
    result: campaigns[];
}

export type { 
    campaigns, 
    campaignResponse, 
    campaignStatus, 
    users, 
    campaignDetails,
    roles,
    userTypes,
    kycStatus
};