// Utility để decode JWT token
export interface JWTPayload {
    sub: string ; // username
    scope: string; // permissions
    iss: string; // issuer
    name: string; // user name
    exp: number; // expiration time
    iat: number; // issued at
    userId: string; // user ID
    jti: string; // JWT ID
  }
  
  export const decodeJWT = (token: string): JWTPayload | null => {
    try {
      // JWT token có 3 phần: header.payload.signature
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT token format');
      }
  
      // Decode payload (phần thứ 2)
      const payload = parts[1];
      const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      const payloadObject = JSON.parse(decodedPayload);
      console.log("payloadObject", payloadObject);
      return payloadObject;
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  };
  
  export const isTokenExpired = (token: string): boolean => {
    const payload = decodeJWT(token);
    if (!payload) return true;
  
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  };
  
  export const getTokenExpirationTime = (token: string): Date | null => {
    const payload = decodeJWT(token);
    if (!payload) return null;
  
    return new Date(payload.exp * 1000);
  };
  
  export const getTokenIssuedTime = (token: string): Date | null => {
    const payload = decodeJWT(token);
    if (!payload) return null;
  
    return new Date(payload.iat * 1000);
  };
  
  export const getUserInfo = (token: string): { username: string; name: string; scope: string; userId: string } | null => {
    const payload = decodeJWT(token);
    console.log(payload);
    if (!payload) return null;
  
    return {
      username: payload.sub,
      name: payload.name,
      scope: payload.scope,
      userId: payload.userId,
    };
  };
  
  export const hasPermission = (token: string, permission: string): boolean => {
    const payload = decodeJWT(token);
    if (!payload) return false;
  
    const scopes = payload.scope.split(' ');
    return scopes.includes(permission);
  };
  
  export const getUserId = (token: string): string | null => {
    const payload = decodeJWT(token);
    if (!payload) return null;
  
    return payload.userId;
  };
  
  export const isAdmin = (token: string): boolean => {
    return hasPermission(token, 'ADMIN');
  };
  
  export const isCampaignOwner = (token: string): boolean => {
    return hasPermission(token, 'CAMPAIGN_OWNER');
  }; 