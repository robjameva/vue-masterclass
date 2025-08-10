import { supabase } from "@/lib/supabaseClient";
import type { CreateNewTask } from '@/types/CreateNewForm'
import type { QueryData } from "@supabase/supabase-js";

export type TasksWithProject = QueryData<typeof tasksWithProjectsQuery>;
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
export const taskQuery = (id: string) => {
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

export const profilesQuery = supabase.from('profiles').select(`id, full_name`)

export type Profile = QueryData<ReturnType<typeof profileQuery>>;
export const profileQuery = ({ column, value }: { column: string, value: string }) => {
  return supabase.from('profiles')
    .select()
    .eq(column, value)
    .single();
}


export type Collabs = QueryData<ReturnType<typeof groupedProfilesQuery>>;
export const groupedProfilesQuery = (userIds: string[]) => {
  return supabase.from('profiles')
    .select('username, id, avatar_url, full_name')
    .in('id', userIds)
}

export const updateProjectQuery = (updatedProject = {}, id: number) => {
  return supabase
    .from('projects')
    .update(updatedProject)
    .eq('id', id)
}

export const updateTaskQuery = (updatedTask = {}, id: number) => {
  return supabase
    .from('tasks')
    .update(updatedTask)
    .eq('id', id)
}

export const createNewTaskQuery = (newTask: CreateNewTask) => {
  return supabase.from('tasks').insert(newTask)
}

export const deleteTaskQuery = (id: number) => {
  return supabase.from('tasks').delete().eq('id', id);
}
