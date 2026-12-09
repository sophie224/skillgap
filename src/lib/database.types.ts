// TypeScript types for the database in supabase/migrations.
// Written to match what `npx supabase gen types typescript` produces.
// Once your Supabase project exists, regenerate this file with:
//   npx supabase gen types typescript --project-id <your-project-id> > src/lib/database.types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type SkillImportance = 'required' | 'nice_to_have'
export type RoadmapStatus = 'active' | 'completed' | 'archived'
export type TaskKind = 'course' | 'video' | 'article' | 'docs' | 'exercise' | 'project' | 'quiz'

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; target_role: string | null; daily_minutes: number; created_at: string }
        Insert: { id: string; full_name?: string | null; target_role?: string | null; daily_minutes?: number; created_at?: string }
        Update: { id?: string; full_name?: string | null; target_role?: string | null; daily_minutes?: number; created_at?: string }
        Relationships: []
      }
      skills: {
        Row: { id: number; name: string; slug: string; category: string; created_at: string }
        Insert: { name: string; slug: string; category?: string; created_at?: string }
        Update: { name?: string; slug?: string; category?: string; created_at?: string }
        Relationships: []
      }
      user_skills: {
        Row: { user_id: string; skill_id: number; level: number; updated_at: string }
        Insert: { user_id: string; skill_id: number; level?: number; updated_at?: string }
        Update: { user_id?: string; skill_id?: number; level?: number; updated_at?: string }
        Relationships: [
          { foreignKeyName: 'user_skills_skill_id_fkey'; columns: ['skill_id']; isOneToOne: false; referencedRelation: 'skills'; referencedColumns: ['id'] },
        ]
      }
      jobs: {
        Row: { id: string; user_id: string; title: string; company: string | null; url: string | null; description: string; created_at: string }
        Insert: { id?: string; user_id: string; title: string; company?: string | null; url?: string | null; description: string; created_at?: string }
        Update: { id?: string; user_id?: string; title?: string; company?: string | null; url?: string | null; description?: string; created_at?: string }
        Relationships: []
      }
      job_skills: {
        Row: { job_id: string; skill_id: number; required_level: number; importance: SkillImportance }
        Insert: { job_id: string; skill_id: number; required_level?: number; importance?: SkillImportance }
        Update: { job_id?: string; skill_id?: number; required_level?: number; importance?: SkillImportance }
        Relationships: [
          { foreignKeyName: 'job_skills_job_id_fkey'; columns: ['job_id']; isOneToOne: false; referencedRelation: 'jobs'; referencedColumns: ['id'] },
          { foreignKeyName: 'job_skills_skill_id_fkey'; columns: ['skill_id']; isOneToOne: false; referencedRelation: 'skills'; referencedColumns: ['id'] },
        ]
      }
      roadmaps: {
        Row: { id: string; user_id: string; job_id: string | null; title: string; daily_minutes: number; status: RoadmapStatus; created_at: string }
        Insert: { id?: string; user_id: string; job_id?: string | null; title: string; daily_minutes?: number; status?: RoadmapStatus; created_at?: string }
        Update: { id?: string; user_id?: string; job_id?: string | null; title?: string; daily_minutes?: number; status?: RoadmapStatus; created_at?: string }
        Relationships: [
          { foreignKeyName: 'roadmaps_job_id_fkey'; columns: ['job_id']; isOneToOne: false; referencedRelation: 'jobs'; referencedColumns: ['id'] },
        ]
      }
      roadmap_weeks: {
        Row: { id: string; roadmap_id: string; week_number: number; skill_id: number | null; title: string }
        Insert: { id?: string; roadmap_id: string; week_number: number; skill_id?: number | null; title: string }
        Update: { id?: string; roadmap_id?: string; week_number?: number; skill_id?: number | null; title?: string }
        Relationships: [
          { foreignKeyName: 'roadmap_weeks_roadmap_id_fkey'; columns: ['roadmap_id']; isOneToOne: false; referencedRelation: 'roadmaps'; referencedColumns: ['id'] },
          { foreignKeyName: 'roadmap_weeks_skill_id_fkey'; columns: ['skill_id']; isOneToOne: false; referencedRelation: 'skills'; referencedColumns: ['id'] },
        ]
      }
      tasks: {
        Row: { id: string; week_id: string; title: string; kind: TaskKind; minutes: number; resource_url: string | null; position: number; completed_at: string | null }
        Insert: { id?: string; week_id: string; title: string; kind?: TaskKind; minutes?: number; resource_url?: string | null; position?: number; completed_at?: string | null }
        Update: { id?: string; week_id?: string; title?: string; kind?: TaskKind; minutes?: number; resource_url?: string | null; position?: number; completed_at?: string | null }
        Relationships: [
          { foreignKeyName: 'tasks_week_id_fkey'; columns: ['week_id']; isOneToOne: false; referencedRelation: 'roadmap_weeks'; referencedColumns: ['id'] },
        ]
      }
      activity_log: {
        Row: { id: number; user_id: string; task_id: string | null; day: string; minutes: number }
        Insert: { user_id: string; task_id?: string | null; day?: string; minutes?: number }
        Update: { user_id?: string; task_id?: string | null; day?: string; minutes?: number }
        Relationships: []
      }
    }
    Views: {
      job_skill_gaps: {
        Row: {
          job_id: string
          skill_id: number
          skill_name: string
          importance: SkillImportance
          required_level: number
          user_level: number
          gap: number
        }
        Relationships: []
      }
    }
    Functions: {
      job_match_score: { Args: { p_job_id: string }; Returns: number }
      current_streak: { Args: Record<PropertyKey, never>; Returns: number }
      complete_task: { Args: { p_task_id: string; p_done?: boolean }; Returns: undefined }
    }
    Enums: {
      skill_importance: SkillImportance
      roadmap_status: RoadmapStatus
      task_kind: TaskKind
    }
    CompositeTypes: Record<string, never>
  }
}

// Shortcut: Row<'jobs'> is one row of the jobs table.
export type Row<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
