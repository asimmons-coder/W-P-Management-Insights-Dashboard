import { Employee, Session, SessionStatus } from './types';
import { generateAdamSessions } from './utils';

// Helper to quickly generate basic stats for other employees
const generateSimpleSessions = (count: number, completed: number, noShow: number): Session[] => {
    const sessions: Session[] = [];
    const scheduled = count - completed - noShow;
    
    for (let i = 1; i <= completed; i++) sessions.push({ id: `c-${i}`, number: i, date: '2023-01-01', status: SessionStatus.COMPLETED });
    for (let i = 1; i <= noShow; i++) sessions.push({ id: `n-${i}`, number: completed + i, date: '2023-06-01', status: SessionStatus.NO_SHOW });
    for (let i = 1; i <= scheduled; i++) sessions.push({ id: `s-${i}`, number: completed + noShow + i, date: '2024-05-01', status: SessionStatus.SCHEDULED });
    
    return sessions;
}

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Adam Pintar',
    program: 'GROW',
    sessions: generateAdamSessions(),
    totalSessions: 75,
    completedSessions: 61,
    noShows: 10,
    scheduledSessions: 4,
  },
  {
    id: '2',
    name: 'Kylie Kinder',
    program: 'GROW',
    sessions: generateSimpleSessions(42, 16, 15),
    totalSessions: 42,
    completedSessions: 16,
    noShows: 15,
    scheduledSessions: 11,
  },
  {
    id: '3',
    name: 'Matt Guay',
    program: 'GROW',
    sessions: generateSimpleSessions(7, 7, 0),
    totalSessions: 7,
    completedSessions: 7,
    noShows: 0,
    scheduledSessions: 0,
  },
  {
    id: '4',
    name: 'Chad Bohm',
    program: 'GROW',
    sessions: generateSimpleSessions(44, 40, 4),
    totalSessions: 44,
    completedSessions: 40,
    noShows: 4,
    scheduledSessions: 0,
  },
  {
    id: '5',
    name: 'Kyle Winters',
    program: 'GROW',
    sessions: generateSimpleSessions(34, 31, 1),
    totalSessions: 34,
    completedSessions: 31,
    noShows: 1,
    scheduledSessions: 2,
  },
  {
    id: '6',
    name: 'Bryan Spisak',
    program: 'GROW',
    sessions: generateSimpleSessions(34, 31, 2),
    totalSessions: 34,
    completedSessions: 31,
    noShows: 2,
    scheduledSessions: 1,
  },
  {
    id: '7',
    name: 'Sarah McKinney',
    program: 'GROW',
    sessions: generateSimpleSessions(0, 0, 0),
    totalSessions: 0,
    completedSessions: 0,
    noShows: 0,
    scheduledSessions: 0,
  },
  {
    id: '8',
    name: 'Kerry Vick',
    program: 'GROW',
    sessions: generateSimpleSessions(2, 1, 0),
    totalSessions: 2,
    completedSessions: 1,
    noShows: 0,
    scheduledSessions: 1,
  },
];
