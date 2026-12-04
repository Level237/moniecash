import React, { createContext, useContext, useMemo, useState } from 'react';

export type PaymentProvider = 'ORANGE_MONEY' | 'MTN_MOMO' | 'AGENT' | 'BILL';
export type TransactionType = 'PAYMENT_IN' | 'WITHDRAWAL' | 'TRANSFER' | 'BILL';
export type KycStatus = 'NOT_STARTED' | 'PENDING' | 'VERIFIED';

export interface MerchantProfile {
  phone: string;
  businessName: string;
  businessType: string;
  category: string;
  location: string;
  merchantCode: string;
  kycStatus: KycStatus;
}

export interface Transaction {
  id: string;
  reference: string;
  type: TransactionType;
  provider: PaymentProvider;
  amount: number;
  fee: number;
  pointsEarned: number;
  counterparty: string;
  note?: string;
  createdAt: string;
  status: 'SUCCESS' | 'PENDING';
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  requiredPoints: number;
  type: 'BONUS' | 'FEE_DISCOUNT' | 'SAVINGS' | 'CREDIT';
  requiresKyc: boolean;
  claimed: boolean;
}

export interface GrowthIndicator {
  id: string;
  label: string;
  score: number; // 0 to 100
}

export type NotificationCategory = 'PAYMENT' | 'REWARD' | 'SECURITY';

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  targetRoute?: string;
}

interface MonieCashContextValue {
  hasSeenOnboarding: boolean;
  isAuthenticated: boolean;
  pin: string | null;
  pendingPhone: string;
  merchant: MerchantProfile;
  balance: number;
  hideBalance: boolean;
  growthPoints: number;
  level: number;
  nextLevelPoints: number;
  indicators: GrowthIndicator[];
  transactions: Transaction[];
  rewards: RewardItem[];
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  completeOnboarding: () => void;
  setPendingPhone: (phone: string) => void;
  isKnownPhone: (digits: string) => boolean;
  verifyLoginPin: (digits: string, enteredPin: string) => boolean;
  setPin: (pin: string) => void;
  completeBusinessSetup: (data: {
    businessName: string;
    businessType: string;
    category: string;
    location: string;
  }) => void;
  toggleHideBalance: () => void;
  simulatePayment: (params: {
    amount: number;
    provider: 'ORANGE_MONEY' | 'MTN_MOMO';
    customerName?: string;
    note?: string;
  }) => Transaction;
  claimReward: (rewardId: string) => boolean;
  submitKyc: (cniNumber: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemo: () => void;
}

const now = Date.now();
const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

const INITIAL_MERCHANT: MerchantProfile = {
  phone: '+237 6 90 39 43 65',
  businessName: 'Boutique Bouba',
  businessType: 'Boutique & Épicerie',
  category: 'Alimentation générale',
  location: 'Douala, Akwa',
  merchantCode: 'MC-DLA-4821',
  kycStatus: 'NOT_STARTED',
};

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    reference: 'MC20261202001',
    type: 'PAYMENT_IN',
    provider: 'ORANGE_MONEY',
    amount: 12500,
    fee: 125,
    pointsEarned: 15,
    counterparty: 'Sandrine N.',
    note: 'Achat provisions',
    createdAt: new Date(now - 1 * HOUR).toISOString(),
    status: 'SUCCESS',
  },
  {
    id: 'tx-2',
    reference: 'MC20261202002',
    type: 'PAYMENT_IN',
    provider: 'MTN_MOMO',
    amount: 8000,
    fee: 80,
    pointsEarned: 10,
    counterparty: 'Junior K.',
    note: 'Paiement QR boutique',
    createdAt: new Date(now - 3 * HOUR).toISOString(),
    status: 'SUCCESS',
  },
  {
    id: 'tx-3',
    reference: 'MC20261201003',
    type: 'PAYMENT_IN',
    provider: 'ORANGE_MONEY',
    amount: 24000,
    fee: 240,
    pointsEarned: 25,
    counterparty: 'Mireille T.',
    note: 'Carton boissons',
    createdAt: new Date(now - 1 * DAY).toISOString(),
    status: 'SUCCESS',
  },
  {
    id: 'tx-4',
    reference: 'MC20261130004',
    type: 'WITHDRAWAL',
    provider: 'MTN_MOMO',
    amount: 15000,
    fee: 150,
    pointsEarned: 0,
    counterparty: 'Retrait MTN MoMo',
    createdAt: new Date(now - 2 * DAY).toISOString(),
    status: 'SUCCESS',
  },
  {
    id: 'tx-5',
    reference: 'MC20261128005',
    type: 'PAYMENT_IN',
    provider: 'MTN_MOMO',
    amount: 32000,
    fee: 320,
    pointsEarned: 30,
    counterparty: 'Établissements Fotso',
    note: 'Commande grossiste',
    createdAt: new Date(now - 4 * DAY).toISOString(),
    status: 'SUCCESS',
  },
];

const INITIAL_REWARDS: RewardItem[] = [
  {
    id: 'rew-bonus-500',
    title: 'Bonus de 500 FCFA',
    description: 'Un cadeau crédité directement sur votre compte marchand.',
    requiredPoints: 200,
    type: 'BONUS',
    requiresKyc: false,
    claimed: false,
  },
  {
    id: 'rew-fee-discount',
    title: 'Réduction frais d’encaissement',
    description: 'Profitez de -25% sur vos frais MonieCash pendant 30 jours.',
    requiredPoints: 300,
    type: 'FEE_DISCOUNT',
    requiresKyc: false,
    claimed: false,
  },
  {
    id: 'rew-credit-35k',
    title: 'Offre de crédit 35 000 FCFA',
    description: 'Fonds de roulement rapide via nos partenaires financiers (CNI requise).',
    requiredPoints: 350,
    type: 'CREDIT',
    requiresKyc: true,
    claimed: false,
  },
  {
    id: 'rew-savings',
    title: 'Épargne Marchand',
    description: 'Mettez automatiquement de côté 5% de vos ventes chaque semaine.',
    requiredPoints: 450,
    type: 'SAVINGS',
    requiresKyc: true,
    claimed: false,
  },
];

const INITIAL_INDICATORS: GrowthIndicator[] = [
  { id: 'ind-1', label: 'Régularité des encaissements', score: 82 },
  { id: 'ind-2', label: 'Stabilité de l’activité', score: 74 },
  { id: 'ind-3', label: 'Évolution du chiffre d’affaires', score: 68 },
  { id: 'ind-4', label: 'Diversité des clients', score: 79 },
  { id: 'ind-5', label: 'Progression des performances', score: 71 },
];

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    category: 'PAYMENT',
    title: 'Encaissement reçu : +12 500 FCFA',
    body: 'Sandrine N. a réglé par Orange Money. +15 points de croissance ajoutés.',
    createdAt: new Date(now - 1 * HOUR).toISOString(),
    read: false,
    targetRoute: '/(modals)/receipt/tx-1',
  },
  {
    id: 'notif-2',
    category: 'REWARD',
    title: 'Bonus de 500 FCFA disponible',
    body: 'Vous avez assez de points pour activer votre bonus dans Bonus & Cadeaux.',
    createdAt: new Date(now - 3 * HOUR).toISOString(),
    read: false,
    targetRoute: '/(tabs)/rewards',
  },
  {
    id: 'notif-3',
    category: 'PAYMENT',
    title: 'Encaissement reçu : +8 000 FCFA',
    body: 'Junior K. a payé via MTN MoMo sur votre QR boutique.',
    createdAt: new Date(now - 5 * HOUR).toISOString(),
    read: true,
    targetRoute: '/(modals)/receipt/tx-2',
  },
  {
    id: 'notif-4',
    category: 'SECURITY',
    title: 'Vérifiez votre CNI pour le micro-crédit',
    body: 'Complétez votre identification pour débloquer l’offre de 35 000 FCFA.',
    createdAt: new Date(now - 1 * DAY).toISOString(),
    read: true,
    targetRoute: '/(modals)/kyc',
  },
  {
    id: 'notif-5',
    category: 'PAYMENT',
    title: 'Retrait confirmé : 15 000 FCFA',
    body: 'Votre transfert vers votre compte MTN MoMo a été exécuté.',
    createdAt: new Date(now - 2 * DAY).toISOString(),
    read: true,
    targetRoute: '/(modals)/receipt/tx-4',
  },
];

const MonieCashContext = createContext<MonieCashContextValue | null>(null);

export function MonieCashProvider({ children }: { children: React.ReactNode }) {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPinState] = useState<string | null>(null);
  const [pendingPhone, setPendingPhone] = useState('');
  // Compte autorisé pour les tests (690 39 43 65 → PIN 1234)
  const [registeredPins, setRegisteredPins] = useState<Record<string, string>>({
    '690394365': '1234',
  });
  const [merchant, setMerchant] = useState<MerchantProfile>(INITIAL_MERCHANT);
  const [balance, setBalance] = useState(148500);
  const [hideBalance, setHideBalance] = useState(false);
  const [growthPoints, setGrowthPoints] = useState(325);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );

  const level = Math.floor(growthPoints / 100) + 1;
  const nextLevelPoints = level * 100;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const value = useMemo<MonieCashContextValue>(
    () => ({
      hasSeenOnboarding,
      isAuthenticated,
      pin,
      pendingPhone,
      merchant,
      balance,
      hideBalance,
      growthPoints,
      level,
      nextLevelPoints,
      indicators: INITIAL_INDICATORS,
      transactions,
      rewards,
      notifications,
      unreadNotificationsCount,
      completeOnboarding: () => setHasSeenOnboarding(true),
      setPendingPhone: (phone) => setPendingPhone(phone),
      isKnownPhone: (digits) => Boolean(registeredPins[digits]),
      verifyLoginPin: (digits, enteredPin) => {
        const expected = registeredPins[digits];
        if (!expected || expected !== enteredPin) return false;
        setPinState(enteredPin);
        setIsAuthenticated(true);
        return true;
      },
      setPin: (nextPin) => {
        setPinState(nextPin);
        if (pendingPhone) {
          setRegisteredPins((prev) => ({ ...prev, [pendingPhone]: nextPin }));
        }
      },
      completeBusinessSetup: ({ businessName, businessType, category, location }) => {
        setMerchant((prev) => ({
          ...prev,
          phone: `+237 ${pendingPhone}`,
          businessName: businessName.trim() || prev.businessName,
          businessType: businessType.trim() || prev.businessType,
          category: category.trim() || prev.category,
          location: location.trim() || prev.location,
        }));
        setIsAuthenticated(true);
      },
      toggleHideBalance: () => setHideBalance((prev) => !prev),
      simulatePayment: ({ amount, provider, customerName, note }) => {
        const fee = Math.round(amount * 0.01);
        const pointsEarned = Math.max(5, Math.min(40, Math.round(amount / 1000)));
        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          reference: `MC${Date.now().toString().slice(-10)}`,
          type: 'PAYMENT_IN',
          provider,
          amount,
          fee,
          pointsEarned,
          counterparty: customerName?.trim() || 'Client boutique',
          note: note?.trim() || 'Encaissement QR MonieCash',
          createdAt: new Date().toISOString(),
          status: 'SUCCESS',
        };
        setTransactions((prev) => [tx, ...prev]);
        setBalance((prev) => prev + (amount - fee));
        setGrowthPoints((prev) => prev + pointsEarned);
        setNotifications((prev) => [
          {
            id: `notif-${Date.now()}`,
            category: 'PAYMENT',
            title: `Encaissement reçu : +${amount.toLocaleString('fr-FR')} FCFA`,
            body: `${tx.counterparty} (${provider === 'ORANGE_MONEY' ? 'Orange Money' : 'MTN MoMo'}). +${pointsEarned} pts ajoutés.`,
            createdAt: tx.createdAt,
            read: false,
            targetRoute: `/(modals)/receipt/${tx.id}`,
          },
          ...prev,
        ]);
        return tx;
      },
      claimReward: (rewardId) => {
        const target = rewards.find((r) => r.id === rewardId);
        if (!target || target.claimed || growthPoints < target.requiredPoints) {
          return false;
        }
        if (target.requiresKyc && merchant.kycStatus !== 'VERIFIED') {
          return false;
        }
        setRewards((prev) =>
          prev.map((r) => (r.id === rewardId ? { ...r, claimed: true } : r))
        );
        // Déduction des points utilisés pour activer l'avantage
        setGrowthPoints((prev) => Math.max(0, prev - target.requiredPoints));

        if (target.id === 'rew-bonus-500') {
          setBalance((prev) => prev + 500);
          const bonusTx: Transaction = {
            id: `tx-bonus-${Date.now()}`,
            reference: `MCB${Date.now().toString().slice(-9)}`,
            type: 'PAYMENT_IN',
            provider: 'AGENT',
            amount: 500,
            fee: 0,
            pointsEarned: 0,
            counterparty: 'Bonus MonieCash',
            note: `Récompense activée (-${target.requiredPoints} pts)`,
            createdAt: new Date().toISOString(),
            status: 'SUCCESS',
          };
          setTransactions((prev) => [bonusTx, ...prev]);
        }
        return true;
      },
      submitKyc: () => {
        setMerchant((prev) => ({ ...prev, kycStatus: 'VERIFIED' }));
      },
      markNotificationRead: (id) => {
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
      },
      markAllNotificationsRead: () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      },
      resetDemo: () => {
        setHasSeenOnboarding(false);
        setIsAuthenticated(false);
        setPinState(null);
        setPendingPhone('');
        setMerchant(INITIAL_MERCHANT);
        setBalance(148500);
        setGrowthPoints(325);
        setTransactions(INITIAL_TRANSACTIONS);
        setRewards(INITIAL_REWARDS);
        setNotifications(INITIAL_NOTIFICATIONS);
      },
    }),
    [
      hasSeenOnboarding,
      isAuthenticated,
      pin,
      pendingPhone,
      registeredPins,
      merchant,
      balance,
      hideBalance,
      growthPoints,
      level,
      nextLevelPoints,
      transactions,
      rewards,
      notifications,
      unreadNotificationsCount,
    ]
  );

  return <MonieCashContext.Provider value={value}>{children}</MonieCashContext.Provider>;
}

export function useMonieCash() {
  const ctx = useContext(MonieCashContext);
  if (!ctx) {
    throw new Error('useMonieCash must be used inside MonieCashProvider');
  }
  return ctx;
}
