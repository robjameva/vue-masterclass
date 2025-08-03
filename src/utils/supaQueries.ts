import { supabase } from "@/lib/supabaseClient";
import type { QueryData } from "@supabase/supabase-js";

export type TaskWithProject = QueryData<typeof tasksWithProjectsQuery>;
export const tasksWithProjectsQuery = supabase
  .from('tasks')
  .select(`
      *,
      projects (
        id, name, slug
      )
    `);


export type Projects = QueryData<typeof projectsQuery>;
export const projectsQuery = supabase
.from('projects')
.select('*');

export type Project = QueryData<ReturnType<typeof projectQuery>>;
export const projectQuery = (slug: string) => {
  return supabase.from('projects')
  .select(`
    *,
    tasks (
      id, name, status, due_date
    )
  `)
  .eq('slug', slug)
  .single();
  }

export type Task = QueryData<ReturnType<typeof taskQuery>>;
export const taskQuery = (id: number) => {
  return supabase.from('tasks')
  .select(`
    *,
    projects (
      id, name, slug
    )
  `)
  .eq('id', id)
  .single();
  }

export type Profile = QueryData<ReturnType<typeof profileQuery>>;
export const profileQuery = (id: string) => {
  return supabase.from('profiles')
  .select()
  .eq('id', id)
  .single();
  }
