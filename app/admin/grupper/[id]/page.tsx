import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { AdminIntro, AdminNotice } from '@/components/admin/admin-intro'
import { GroupMembers } from '@/components/admin/grupper/group-members'
import { formatDate, groupFromRow, toRole, type GroupMember, type PickableUser } from '@/lib/admin/grupper'
import { requireAdminPage } from '@/lib/auth/require-admin-page'
import { createClient } from '@/lib/supabase/server'

// One group in admin: who owns it, what is shared with it, and its members,
// whom an admin can add and remove by hand.
export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

interface SharedItem {
  id: string
  title: string
  href: string
}

// Supabase returns an embedded row as an object (or, typed loosely, a list).
function embedded<T>(value: T | T[] | null | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null
  return value ?? null
}

export default async function GruppePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await requireAdminPage(`/admin/grupper/${id}`)
  if (!UUID.test(id)) notFound()

  const supabase = await createClient()
  const [groupsResult, membersResult, usersResult, listsResult, botsResult, collectionsResult] = await Promise.all([
    supabase.rpc('admin_list_groups'),
    supabase.rpc('admin_group_members', { p_group_id: id }),
    supabase.rpc('admin_list_users'),
    supabase.from('word_list_groups').select('word_lists(id, title)').eq('group_id', id),
    supabase.from('chatbot_groups').select('chatbots(id, name)').eq('group_id', id),
    supabase.from('chatbot_collection_groups').select('chatbot_collections(id, name)').eq('group_id', id),
  ])

  const back = (
    <Link
      href="/admin/grupper"
      className="inline-flex items-center gap-1.5 text-sm text-vlfk-ink-muted hover:text-vlfk-ink"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Alle grupper
    </Link>
  )

  if (groupsResult.error || membersResult.error) {
    console.error('Admin gruppe:', (groupsResult.error ?? membersResult.error)?.message)
    return (
      <div className="space-y-6">
        {back}
        <AdminIntro title="Gruppe" />
        <AdminNotice>
          Fant ikke gruppeoversikten i databasen. Kjør migrasjonen for grupper i admin i Supabase, så vises gruppen her.
        </AdminNotice>
      </div>
    )
  }

  const row = ((groupsResult.data ?? []) as Record<string, unknown>[]).find((r) => String(r.id) === id)
  if (!row) notFound()
  const group = groupFromRow(row)

  const members = ((membersResult.data ?? []) as Record<string, unknown>[]).map(
    (r): GroupMember => ({
      userId: String(r.user_id),
      email: (r.email as string | null) ?? '',
      firstName: (r.first_name as string | null) ?? null,
      role: toRole(r.role),
      joinedAt: String(r.joined_at),
    })
  )

  if (usersResult.error) console.error('Admin gruppe, brukere:', usersResult.error.message)
  const users = ((usersResult.data ?? []) as Record<string, unknown>[]).map(
    (r): PickableUser => ({
      id: String(r.id),
      email: (r.email as string | null) ?? '',
      firstName: (r.first_name as string | null) ?? null,
      role: toRole(r.role),
    })
  )

  const shared: { title: string; items: SharedItem[] }[] = [
    {
      title: 'Ordlister',
      items: (listsResult.data ?? []).flatMap((r) => {
        const list = embedded(r.word_lists as { id: string; title: string } | { id: string; title: string }[] | null)
        return list ? [{ id: list.id, title: list.title, href: `/laer-ord/${list.id}` }] : []
      }),
    },
    {
      title: 'Snakkeboter',
      items: [
        ...(botsResult.data ?? []).flatMap((r) => {
          const bot = embedded(r.chatbots as { id: string; name: string } | { id: string; name: string }[] | null)
          return bot ? [{ id: bot.id, title: bot.name, href: `/snakkebot/${bot.id}` }] : []
        }),
        ...(collectionsResult.data ?? []).flatMap((r) => {
          const c = embedded(
            r.chatbot_collections as { id: string; name: string } | { id: string; name: string }[] | null
          )
          return c ? [{ id: c.id, title: `${c.name} (samling)`, href: `/snakkebot/samling/${c.id}` }] : []
        }),
      ],
    },
  ]

  return (
    <div className="space-y-4 sm:space-y-6">
      {back}
      <AdminIntro
        title={group.name}
        description={
          <>
            Laget av <span className="text-vlfk-ink">{group.ownerName || group.ownerEmail || 'ukjent'}</span>
            {group.ownerName && group.ownerEmail ? ` (${group.ownerEmail})` : ''} {formatDate(group.createdAt)}. Elever
            kommer inn i gruppen med koden{' '}
            <span className="rounded-sm bg-vlfk-lilla px-1.5 py-0.5 font-mono font-semibold tracking-wider text-vlfk-ink">
              {group.accessCode}
            </span>
            , eller du kan legge dem til her.
          </>
        }
      />

      <GroupMembers groupId={group.id} groupName={group.name} members={members} users={users} />

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {shared.map((section) => (
          <div key={section.title} className="rounded-xl border bg-white p-4 sm:p-6">
            <h3 className="text-base font-semibold text-vlfk-ink">
              {section.title} delt med gruppen{' '}
              <span className="font-normal text-vlfk-ink-muted tabular-nums">({section.items.length})</span>
            </h3>
            {section.items.length === 0 ? (
              <p className="mt-2 text-sm text-vlfk-ink-muted">Ingen ennå.</p>
            ) : (
              <ul className="mt-3 divide-y text-sm">
                {section.items.map((item) => (
                  <li key={item.id} className="py-2">
                    <Link href={item.href} className="text-vlfk-ink underline-offset-4 hover:underline">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
