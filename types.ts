export enum RarityClass {
  RARE = 'RARE',
  UNCOMMON = 'UNCOMMON',
  COMMON = 'COMMON'
}

export enum SubClass {
  Apex = 'Apex',
  Visionary = 'Visionary',
  Pioneer = 'Pioneer',
  Ascendant = 'Ascendant',
  Awakened = 'Awakened',
  Emergent = 'Emergent',
  Elite = 'Elite',
  Refined = 'Refined',
  Base = 'Base'
}

export interface NFTData {
  id: string;
  rarityClass: RarityClass;
  subClass: SubClass;
  foldingTechnique: string;
  aura: string;
  color: string;
  material: string;
  rarityPercent?: number;
  description: string;
  imageUrl: string;
}

export interface FilterState {
  search: string;
  rarityClass: string;
  subClass: string;
}

export interface StakingState {
    isStaked: boolean;
    stakedAt: number;
    earned: number;
}