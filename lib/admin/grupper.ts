// Shared types and helpers for the admin page «Grupper».

export type Role = 'student' | 'teacher' | 'admin'

export const ROLE_LABELS: Record<Role, string> = { student: 'Elev', teacher: 'Lærer', admin: 'Admin' }
// Same colours as on «Brukere».
export const ROLE_COLORS: Record<Role, string> = {
  student: 'bg-vlfk-lyseblaa',
  teacher: 'bg-vlfk-lysegronn',
  admin: 'bg-vlfk-gul',
}

export const toRole = (value: unknown): Role => (value === 'admin' || value === 'teacher' ? value : 'student')

export interface AdminGroup {
  id: string
  name: string
  accessCode: string
  ownerId: string
  ownerEmail: string
  ownerName: string | null
  memberCount: number
  wordListCount: number
  chatbotCount: number
  createdAt: string
}

export function groupFromRow(r: Record<string, unknown>): AdminGroup {
  return {
    id: String(r.id),
    name: String(r.name ?? ''),
    accessCode: String(r.access_code ?? ''),
    ownerId: String(r.owner_id ?? ''),
    ownerEmail: (r.owner_email as string | null) ?? '',
    ownerName: (r.owner_name as string | null) ?? null,
    memberCount: Number(r.member_count) || 0,
    wordListCount: Number(r.word_list_count) || 0,
    chatbotCount: Number(r.chatbot_count) || 0,
    createdAt: String(r.created_at),
  }
}

export interface GroupMember {
  userId: string
  email: string
  firstName: string | null
  role: Role
  joinedAt: string
}

/** A user that can be added to a group (from admin_list_users). */
export interface PickableUser {
  id: string
  email: string
  firstName: string | null
  role: Role
}

const dateFormatter = new Intl.DateTimeFormat('nb-NO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Oslo' })
export const formatDate = (value: string | null) => (value ? dateFormatter.format(new Date(value)) : '–')
