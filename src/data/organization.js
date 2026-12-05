/**
 * Turunan data struktur organisasi UKM PCC Periode 2026/2027.
 * Sumber data anggota: src/data/members.js (selaras dengan https://ukmpcc.org/).
 */

import { executiveLeaders, divisions, totalOfficialMembers } from './members.js';

export const organizationPeriod = '2026/2027';

export const leadership = executiveLeaders;

export const boardGroups = divisions.filter((group) => group.group === 'Badan Pengurus Harian');

export const researchGroups = divisions.filter(
  (group) => group.group === 'Penelitian & Pengembangan'
);

export const divisionGroups = divisions.filter((group) => group.group === 'Divisi');

export const departmentGroups = divisions.filter(
  (group) => group.group === 'Departemen Teknis'
);

export const allGroups = [
  ...boardGroups,
  ...researchGroups,
  ...divisionGroups,
  ...departmentGroups,
];

export const totalMembers = totalOfficialMembers;
export const totalUnits = divisions.length;

export const groupTypeLabel = {
  'Badan Pengurus Harian': 'Badan Pengurus Harian',
  'Penelitian & Pengembangan': 'Penelitian & Pengembangan',
  Divisi: 'Divisi',
  'Departemen Teknis': 'Departemen',
};

export const structureSummary = allGroups.map((group) => ({
  id: group.id,
  name: group.name,
  type: group.group,
  count: group.members.length,
  lead: group.members[0]?.fullName ?? '',
  leadRole: group.members[0]?.role ?? '',
}));
