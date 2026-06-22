import { createFundCampaignLogRequest } from '@/types/request/createFundCampaignLogRequest';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { BaseLayout } from '../components/layouts';
import { TransferModal } from '../components/TransferModal';
import { useFundCampaign } from '../hooks/useFundCampaign';
import { fundCampaignDetailsStyles } from '../styles';

export default function FundCampaignDetailScreen() {
  const router = useRouter();
  const { getAllFundCampaignLogs, fundCampaignLogs, createLog } = useFundCampaign();
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);
  const params = useLocalSearchParams();
  

  useEffect(() => {
    if (params.fundCampaign) {
      try {
        loadTransactionHistory(JSON.parse(params.fundCampaign as string).campaign.id);
      } catch (error) {
        console.error('Error parsing campaign data:', error);
      }
    }
  }, [params.fundCampaign]);

  const loadTransactionHistory = async (campaignId: string) => {
    try {
      await getAllFundCampaignLogs(campaignId); 
    } catch (error) {
      console.error('Error loading transaction history:', error);
    }
  };

  const handleTransfer = async (amount: string, receiver: string, note: string) => {
    setIsTransferring(true);
    try {
      console.log('Transfer:', { amount, receiver, note });
      const createFundCampaignLogRequest: createFundCampaignLogRequest = {
        fundCampaignId: JSON.parse(params.fundCampaign as string).id,
        action: 'TRANSFER',
        amount: Number(amount),
        receiver: receiver,
        description: note
      }

      await createLog(createFundCampaignLogRequest);
      
      if (params.fundCampaign) {
        await loadTransactionHistory(JSON.parse(params.fundCampaign as string).campaign.id);
      }
      Alert.alert('Success', 'Transfer completed successfully!');
    } catch (error) {
      console.error('Transfer error:', error);
      throw error;
    } finally {
      setIsTransferring(false);
    }
  };

  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-US') + ' USD';
  };

  if (!params.fundCampaign) {
    return (
      <BaseLayout
        headerTitle="Campaign Details"
        headerIcon="heart"
        headerBackgroundColor="bg-green-600"
      >
        <View style={fundCampaignDetailsStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={fundCampaignDetailsStyles.loadingText}>Loading campaign information...</Text>
        </View>
      </BaseLayout>
    );
  }


  return (
    <BaseLayout
      headerTitle="Campaign Details"
      showBackButton={true}
      headerIcon="heart"
      headerBackgroundColor="bg-green-600"
    >
      <ScrollView style={fundCampaignDetailsStyles.content} showsVerticalScrollIndicator={false}>
        {/* Campaign Info */}
        <View style={fundCampaignDetailsStyles.campaignCard}>
          <View style={fundCampaignDetailsStyles.campaignHeader}>
            <Image 
              source={{ uri: JSON.parse(params.fundCampaign as string).campaign?.campaignDetails.avatar || 'https://via.placeholder.com/80' }} 
              style={fundCampaignDetailsStyles.campaignAvatar}
              defaultSource={require('../assets/images/icon.png')}
            />
            <View style={fundCampaignDetailsStyles.campaignInfo}>
              <Text style={fundCampaignDetailsStyles.campaignTitle}>{JSON.parse(params.fundCampaign as string).campaign?.title}</Text>
              <Text style={fundCampaignDetailsStyles.campaignStatus}>{JSON.parse(params.fundCampaign as string).campaign?.campaignStatus.id}</Text>
            </View>
          </View>

          <Text style={fundCampaignDetailsStyles.campaignDescription}>
            {JSON.parse(params.fundCampaign as string).campaign?.campaignDetails.campaignDescription}
          </Text>

          {/* Progress Bar */}
          <View style={fundCampaignDetailsStyles.progressSection}>
            <View style={fundCampaignDetailsStyles.progressHeader}>
              <Text style={fundCampaignDetailsStyles.progressLabel}>Total Contribution</Text>
              <Text style={fundCampaignDetailsStyles.progressPercentage}>
                {Math.round(100-(JSON.parse(params.fundCampaign as string).balance / JSON.parse(params.fundCampaign as string).campaign?.targetAmount * 100))}%
              </Text>
            </View>
            <View style={fundCampaignDetailsStyles.progressBar}>
              <View style={[fundCampaignDetailsStyles.progressFill, { width: `${Math.min(100-(JSON.parse(params.fundCampaign as string).balance / JSON.parse(params.fundCampaign as string).campaign?.targetAmount * 100), 100)}%` }]} />
            </View>
            <View style={fundCampaignDetailsStyles.amountInfo}>
              <Text style={fundCampaignDetailsStyles.currentAmount}>
                Total Contribution: {formatCurrency(JSON.parse(params.fundCampaign as string).campaign?.currentAmount || 0)}
              </Text>
              <Text style={fundCampaignDetailsStyles.targetAmount}>
                Target: {formatCurrency(JSON.parse(params.fundCampaign as string).campaign?.targetAmount || 0)}
              </Text>
            </View>
          </View>

          {/* Balance Info */}
          <View style={fundCampaignDetailsStyles.balanceSection}>
            <Text style={fundCampaignDetailsStyles.balanceLabel}>Available Balance</Text>
            <Text style={fundCampaignDetailsStyles.balanceAmount}>
              {formatCurrency(JSON.parse(params.fundCampaign as string).balance || 0)}
            </Text>
          </View>

          {/* Transfer Button */}
          <TouchableOpacity 
            style={fundCampaignDetailsStyles.transferButton}
            onPress={() => setShowTransferModal(true)}
          >
            <Ionicons name="send" size={20} color="white" />
            <Text style={fundCampaignDetailsStyles.transferButtonText}>Contribute now</Text>
          </TouchableOpacity>
        </View>

        {/* Transaction History */}
        <View style={fundCampaignDetailsStyles.transactionsSection}>
          <Text style={fundCampaignDetailsStyles.sectionTitle}>Transaction History</Text>
          {fundCampaignLogs.map((transaction) => (
            <View key={transaction.id} style={fundCampaignDetailsStyles.transactionItem}>
              <View style={fundCampaignDetailsStyles.transactionIcon}>
                <Ionicons 
                  name={transaction.fundAction.id === 'TRANSFER' ? 'arrow-up' : 'arrow-down'} 
                  size={20} 
                  color={transaction.fundAction.id === 'TRANSFER' ? '#f44336' : '#4CAF50'} 
                />
              </View>
              <View style={fundCampaignDetailsStyles.transactionInfo}>
                <Text style={fundCampaignDetailsStyles.transactionDescription}>
                  {transaction.description}
                </Text>
                <Text style={fundCampaignDetailsStyles.transactionTime}>
                  {formatDate(transaction.createdAt)}
                </Text>
              </View>
              <View style={fundCampaignDetailsStyles.transactionAmount}>
                <Text style={[
                  fundCampaignDetailsStyles.amountText,
                  { color: transaction.fundAction.id === 'TRANSFER' ? '#f44336' : '#4CAF50' }
                ]}>
                  {transaction.fundAction.id === 'TRANSFER' ? '-' : '+'}
                  {formatCurrency(transaction.amount)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Transfer Modal */}
      <TransferModal
        visible={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        fundCampaign={params.fundCampaign ? JSON.parse(params.fundCampaign as string) : null}
        onTransfer={handleTransfer}
        isLoading={isTransferring}
      />
    </BaseLayout>
  );
}


