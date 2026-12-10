import { lazy } from 'react'

export const AnalyzePage = lazy(() => import('./AnalyzePage').then((m) => ({ default: m.AnalyzePage })))
export const DashboardPage = lazy(() => import('./DashboardPage').then((m) => ({ default: m.DashboardPage })))
export const JobsPage = lazy(() => import('./JobsPage').then((m) => ({ default: m.JobsPage })))
export const RoadmapPage = lazy(() => import('./RoadmapPage').then((m) => ({ default: m.RoadmapPage })))
export const SkillDetailPage = lazy(() => import('./SkillDetailPage').then((m) => ({ default: m.SkillDetailPage })))
export const SkillsPage = lazy(() => import('./SkillsPage').then((m) => ({ default: m.SkillsPage })))
