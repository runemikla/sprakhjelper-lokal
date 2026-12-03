'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createClient, getUser } from '@/lib/supabase/server'
import { isAdmin } from '@/lib/auth/roles'

// Server actions behind the admin page «Grupper». The role is checked here,
// and again in the database functions, which are admin only.

export type ActionResult = { ok: true; added?: number } | { ok: false; error: string }

const addSchema = z.object({
  groupId: z.string().uuid(),
  userIds: z.array(z.string().uuid()).min(1).max(200),
})

/** Adds users to a group without the access code. Members already in it are skipped. */
export async function addGroupMembers(input: { groupId: string; userIds: string[] }): Promise<ActionResult> {
  const user = await getUser()
  if (!user || !(await isAdmin(user))) return { ok: false, error: 'Bare administratorer har tilgang.' }

  const parsed = addSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Velg minst én bruker.' }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('admin_add_group_members', {
    p_group_id: parsed.data.groupId,
    p_user_ids: parsed.data.userIds,
  })
  if (error) {
    console.error('Add group members error:', error.message)
    return { ok: false, error: 'Kunne ikke legge til brukerne.' }
  }

  revalidatePath('/admin/grupper')
  revalidatePath(`/admin/grupper/${parsed.data.groupId}`)
  revalidatePath('/admin/brukere')
  return { ok: true, added: Number(data) || 0 }
}

const removeSchema = z.object({ groupId: z.string().uuid(), userId: z.string().uuid() })

/** Removes one member from a group. The user's account is not touched. */
export async function removeGroupMember(input: { groupId: string; userId: string }): Promise<ActionResult> {
  const user = await getUser()
  if (!user || !(await isAdmin(user))) return { ok: false, error: 'Bare administratorer har tilgang.' }

  const parsed = removeSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'Ugyldig input' }

  const supabase = await createClient()
  const { error } = await supabase.rpc('admin_remove_group_member', {
    p_group_id: parsed.data.groupId,
    p_user_id: parsed.data.userId,
  })
  if (error) {
    console.error('Remove group member error:', error.message)
    return { ok: false, error: 'Kunne ikke fjerne brukeren fra gruppen.' }
  }

  revalidatePath('/admin/grupper')
  revalidatePath(`/admin/grupper/${parsed.data.groupId}`)
  revalidatePath('/admin/brukere')
  return { ok: true }
}
