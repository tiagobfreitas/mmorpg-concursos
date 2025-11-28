// Loader otimizado para missões - carrega sob demanda

import { DailyMission } from '../types/mission';
import { FamilyMission } from '../types/family';

// Cache de missões
let cachedDailyMissions: DailyMission[] | null = null;
let cachedFamilyMissions: FamilyMission[] | null = null;
let cachedCareerMissions: FamilyMission[] | null = null;

// Carregar missões diárias sob demanda
export async function loadDailyMissions(): Promise<DailyMission[]> {
  if (cachedDailyMissions) return cachedDailyMissions;
  
  const { generateDailyMissions } = await import('../data/dailyMissionsData');
  cachedDailyMissions = generateDailyMissions();
  return cachedDailyMissions;
}

// Carregar missões de família sob demanda
export async function loadFamilyMissions(): Promise<FamilyMission[]> {
  if (cachedFamilyMissions) return cachedFamilyMissions;
  
  const { generateFamilyMissions } = await import('../data/familyMissionsData');
  cachedFamilyMissions = generateFamilyMissions();
  return cachedFamilyMissions;
}

// Carregar missões de carreira sob demanda
export async function loadCareerMissions(): Promise<FamilyMission[]> {
  if (cachedCareerMissions) return cachedCareerMissions;
  
  const { generateJobsAndVehiclesMissions } = await import('../data/jobsAndVehiclesData');
  cachedCareerMissions = generateJobsAndVehiclesMissions();
  return cachedCareerMissions;
}

// Limpar cache (útil para desenvolvimento)
export function clearMissionsCache() {
  cachedDailyMissions = null;
  cachedFamilyMissions = null;
  cachedCareerMissions = null;
}
