import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 50,
    paddingHorizontal: 10,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
    height: 64,
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(20, 20, 40, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 12,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtnText: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 14,
    fontWeight: '600',
  },
  validateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#8BC34A',
    borderRadius: 32,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },
  validateBtnText: {
    color: '#0D0D36',
    fontSize: 15,
    fontWeight: '700',
  },
  mainContainer: {
    flex: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupTitleSection: {
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  groupTitle: {
    color: 'white',
    fontSize: 20,
  },
  emptyContainer: {
    position: 'absolute',
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 15,
    fontWeight: '500',
  },
  validateBtnDisabled: {
    backgroundColor: 'rgba(139, 195, 74, 0.35)',
  },
});
