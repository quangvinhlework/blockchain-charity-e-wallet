import { StyleSheet } from 'react-native';
import { borderRadius, colors, shadows, spacing, typography } from '../common';

export const fundCampaignDetailsStyles = StyleSheet.create({
  content: {
    flex: 1,
  },
  
  campaignCard: {
    backgroundColor: colors.white,
    margin: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
  
  campaignHeader: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  
  campaignAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: spacing.md,
  },
  
  campaignInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  
  campaignTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  
  campaignStatus: {
    fontSize: typography.body2.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  
  campaignDescription: {
    fontSize: typography.body1.fontSize,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  
  progressSection: {
    marginBottom: spacing.xl,
  },
  
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  progressLabel: {
    fontSize: typography.body1.fontSize,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  
  progressPercentage: {
    fontSize: typography.h4.fontSize,
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  progressBar: {
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: 6,
    marginBottom: spacing.md,
  },
  
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 6,
  },
  
  amountInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  currentAmount: {
    fontSize: typography.body2.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  
  targetAmount: {
    fontSize: typography.body2.fontSize,
    color: colors.textSecondary,
  },
  
  balanceSection: {
    backgroundColor: colors.gray50,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  
  balanceLabel: {
    fontSize: typography.body2.fontSize,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  
  balanceAmount: {
    fontSize: typography.h2.fontSize,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  
  transferButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  
  transferButtonText: {
    color: colors.textLight,
    fontSize: typography.h4.fontSize,
    fontWeight: '600',
  },
  
  transactionsSection: {
    backgroundColor: colors.white,
    margin: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
  
  sectionTitle: {
    fontSize: typography.h4.fontSize,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  transactionInfo: {
    flex: 1,
  },
  
  transactionDescription: {
    fontSize: typography.body1.fontSize,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  
  transactionTime: {
    fontSize: typography.caption.fontSize,
    color: colors.textTertiary,
  },
  
  transactionAmount: {
    alignItems: 'flex-end',
  },
  
  amountText: {
    fontSize: typography.body1.fontSize,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  
  loadingText: {
    fontSize: typography.body1.fontSize,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});
