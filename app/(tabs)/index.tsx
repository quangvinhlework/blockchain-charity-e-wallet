import { FundCampaigns } from '@/types/response/fundCampaignResponse';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../components/Button';
import { FundCampaignCard } from '../../components/FundCampaignCard';
import { TabLayout } from '../../components/layouts';
import { useAuthContext } from '../../context/authContext';
import { useFundCampaign } from '../../hooks/useFundCampaign';
import { dashboardStyles } from '../../styles';



export default function FundCampaignsScreen() {
  const router = useRouter();
  const { fundCampaigns, loading, error, fetchFundCampaigns } = useFundCampaign();
  const { userInfo } = useAuthContext();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await fetchFundCampaigns();
    setRefreshing(false);
  }, [fetchFundCampaigns]);

  useEffect(() => {
    onRefresh();
  }, []);

  const handleCampaignPress = (fundCampaign: FundCampaigns) => {
    router.push({
      pathname: '/FundCampaignDetails' as any,
      params: { 
        fundCampaign: JSON.stringify(fundCampaign)
      }
    });
  };


  if (error) {
    return (
      <TabLayout
        headerTitle="Vcharity E-Wallet"
        headerSubtitle="Error occurred"
        headerIcon="alert-circle"
        headerBackgroundColor="bg-red-600"
      >
        <View style={dashboardStyles.errorContainer}>
          <Text style={dashboardStyles.errorText}>Có lỗi xảy ra: {error}</Text>
          <TouchableOpacity style={dashboardStyles.retryButton} onPress={onRefresh}>
            <Text style={dashboardStyles.retryButtonText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      </TabLayout>
    );
  }

  return (
    <TabLayout
      headerTitle="Vcharity E-Wallet"
      headerSubtitle="List of fund campaigns"
      headerIcon="heart"
      headerBackgroundColor="bg-green-600"
    >
      {fundCampaigns.length === 0 || fundCampaigns === null || fundCampaigns === undefined ? (
        <View style={dashboardStyles.emptyContainer}>
          <Text style={dashboardStyles.emptyText}>No fund campaigns</Text> 
          <Button title="Refresh" onPress={onRefresh} />
        </View>
      ) : (
        <FlatList
          data={fundCampaigns}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FundCampaignCard 
              fundCampaign={item} 
              onPress={() => handleCampaignPress(item)}
            />
          )}
          contentContainerStyle={dashboardStyles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </TabLayout>
  );
}


