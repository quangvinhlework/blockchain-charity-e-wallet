import { kycStatus } from './kycStatus';
import { roles } from './roles';
import { userTypes } from './userType';

interface users {
    id: string;
    username: string;
    email: string;
    phone: string | null;
    createdAt: string;
    roles: roles[];
    userType: userTypes;
    kycStatus: kycStatus;
}

export type { users };
