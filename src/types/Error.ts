import type { PostgrestError } from '@supabase/supabase-js'

export interface CustomError extends Error {
  customCode?: number
  details?: string
}
export interface ExtendedPostgrestError extends PostgrestError {
  statusCode?: number
}
