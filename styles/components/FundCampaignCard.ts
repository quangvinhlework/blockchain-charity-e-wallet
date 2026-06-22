import { StyleSheet } from 'react-native';
import { borderRadius, colors, shadows, spacing, typography } from '../common';

export const fundCampaignCardStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  
  cardHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: spacing.md,
  },
  
  cardHeaderInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  
  campaignTitle: {
    fontSize: typography.h4.fontSize,
    fontWeight: typography.h4.fontWeight,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  
  campaignStatus: {
    fontSize: typography.body2.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  
  description: {
    fontSize: typography.body2.fontSize,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  
  balanceContainer: {
    backgroundColor: colors.gray50,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  balanceLabel: {
    fontSize: typography.body2.fontSize,
    color: colors.textSecondary,
  },
  
  balanceAmount: {
    fontSize: typography.body1.fontSize,
    fontWeight: 'bold',
    color: colors.secondary,
  },
});
