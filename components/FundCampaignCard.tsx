import { Image, Text, TouchableOpacity, View } from "react-native";

import { FundCampaigns } from "@/types/response/fundCampaignResponse";
import { fundCampaignCardStyles } from "../styles";

interface FundCampaignCardProps {
    fundCampaign: FundCampaigns;
    onPress: () => void;
  }
  
  export const FundCampaignCard: React.FC<FundCampaignCardProps> = ({ fundCampaign, onPress }) => {
    console.log(fundCampaign);
      return (
    <TouchableOpacity style={fundCampaignCardStyles.card} onPress={onPress}>
      <View style={fundCampaignCardStyles.cardHeader}>
        <Image
          source={{ uri: fundCampaign.campaign?.campaignDetails?.avatar || 'https://nads.1cdn.vn/2024/11/22/74da3f39-759b-4f08-8850-4c8f2937e81a-1_mangeshdes.png' }} 
          style={fundCampaignCardStyles.avatar}
        />
        <View style={fundCampaignCardStyles.cardHeaderInfo}>
          <Text style={fundCampaignCardStyles.campaignTitle} numberOfLines={2}>
            {fundCampaign.campaign?.title}
          </Text>
          <Text style={fundCampaignCardStyles.campaignStatus}>
            {fundCampaign.campaign?.campaignStatus.id}
          </Text>
        </View>
      </View>
      
      <Text style={fundCampaignCardStyles.description} numberOfLines={3}>
        {fundCampaign.campaign?.campaignDetails?.campaignDescription}
      </Text>
      
      <View style={fundCampaignCardStyles.balanceContainer}>
        <Text style={fundCampaignCardStyles.balanceLabel}>Balance:</Text>
        <Text style={fundCampaignCardStyles.balanceAmount}>{fundCampaign.balance?.toLocaleString()} USD</Text>
      </View>
    </TouchableOpacity>
  );
  };

  