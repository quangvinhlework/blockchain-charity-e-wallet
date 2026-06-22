import { StyleSheet } from 'react-native';
import { borderRadius, colors, spacing, typography } from '../common';

export const dashboardStyles = StyleSheet.create({
  listContainer: {
    padding: spacing.md,
  },
  
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  
  errorText: {
    fontSize: typography.body1.fontSize,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
  },
  
  retryButtonText: {
    color: colors.textLight,
    fontSize: typography.body1.fontSize,
    fontWeight: '600',
  },
  
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  
  emptyText: {
    fontSize: typography.body1.fontSize,
    color: colors.textTertiary,
    textAlign: 'center',
  },
});
