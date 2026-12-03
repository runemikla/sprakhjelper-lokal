'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Check, Search, UserMinus, UserPlus } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { addGroupMembers, removeGroupMember } from '@/app/admin/grupper/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  formatDate,
  ROLE_COLORS,
  ROLE_LABELS,
  type GroupMember,
  type PickableUser,
  type Role,
} from '@/lib/admin/grupper'
import { cn } from '@/lib/utils'

// The members of one group. An admin can add people by searching for them
// (no access code needed) and remove members again.

function RoleTag({ role }: { role: Role }) {
  return (
    <span className={cn('rounded-sm px-2 py-1 text-xs font-medium text-vlfk-ink', ROLE_COLORS[role])}>
      {ROLE_LABELS[role]}
    </span>
  )
}

// How many search results the dialog shows at once.
const MAX_RESULTS = 50

function AddMembersDialog({
  groupId,
  groupName,
  candidates,
  onAdded,
}: {
  groupId: string
  groupName: string
  // Users who are not in the group yet.
  candidates: PickableUser[]
  onAdded: (userIds: string[]) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [selected, setSelected] = React.useState<string[]>([])
  const [error, setError] = React.useState<string | null>(null)
  const [pending, startTransition] = React.useTransition()

  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (next) {
      setQuery('')
      setSelected([])
      setError(null)
    }
  }

  const matches = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return candidates.filter(
      (u) => !q || u.email.toLowerCase().includes(q) || (u.firstName ?? '').toLowerCase().includes(q)
    )
  }, [candidates, query])
  const shown = matches.slice(0, MAX_RESULTS)

  const toggle = (id: string) =>
    setSelected((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const confirm = () =>
    startTransition(async () => {
      setError(null)
      const result = await addGroupMembers({ groupId, userIds: selected })
      if (result.ok) {
        setOpen(false)
        onAdded(selected)
      } else {
        setError(result.error)
      }
    })

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <Button size="sm" className="h-9 gap-1.5">
          <UserPlus className="size-4" aria-hidden="true" />
          Legg til personer
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-1rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl bg-white p-5 shadow-xl focus:outline-none sm:p-6">
          <Dialog.Title className="text-lg font-semibold text-vlfk-ink">Legg til i {groupName}</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-vlfk-ink-muted">
            Søk opp personer som har konto i Språkhjelp, og huk av dem du vil legge til. De trenger ikke koden.
          </Dialog.Description>

          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-vlfk-ink-muted" aria-hidden="true" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Søk på e-post eller navn"
              aria-label="Søk etter bruker"
              className="h-9 pl-9 text-base sm:text-sm"
              autoFocus
            />
          </div>

          <ul className="mt-3 min-h-0 flex-1 divide-y overflow-y-auto rounded-lg border sm:max-h-80" aria-label="Brukere">
            {shown.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-vlfk-ink-muted">
                {candidates.length === 0 ? 'Alle brukere er allerede med i gruppen.' : 'Fant ingen brukere.'}
              </li>
            ) : (
              shown.map((u) => {
                const checked = selected.includes(u.id)
                return (
                  <li key={u.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggle(u.id)}
                      className={cn(
                        'flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-vlfk-surface-muted focus-visible:bg-vlfk-surface-muted focus-visible:outline-none',
                        checked && 'bg-vlfk-lilla/25 hover:bg-vlfk-lilla/35'
                      )}
                    >
                      <span
                        className={cn(
                          'flex size-4 shrink-0 items-center justify-center rounded-sm border border-vlfk-ink-muted',
                          checked && 'border-vlfk-ink bg-vlfk-ink text-white'
                        )}
                        aria-hidden="true"
                      >
                        {checked && <Check className="size-3" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium text-vlfk-ink">{u.firstName || u.email}</span>
                        {u.firstName && <span className="block truncate text-xs text-vlfk-ink-muted">{u.email}</span>}
                      </span>
                      <RoleTag role={u.role} />
                    </button>
                  </li>
                )
              })
            )}
          </ul>
          {matches.length > MAX_RESULTS && (
            <p className="mt-2 text-xs text-vlfk-ink-muted">
              Viser {MAX_RESULTS} av {matches.length}. Søk for å finne flere.
            </p>
          )}

          {error && <p className="mt-3 rounded-md bg-vlfk-rod-oransje/15 px-3 py-2 text-sm text-vlfk-ink">{error}</p>}

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            <Dialog.Close asChild>
              <Button variant="outline" disabled={pending}>
                Avbryt
              </Button>
            </Dialog.Close>
            <Button onClick={confirm} disabled={pending || selected.length === 0}>
              {pending
                ? 'Legger til …'
                : selected.length === 0
                  ? 'Legg til'
                  : `Legg til ${selected.length} ${selected.length === 1 ? 'person' : 'personer'}`}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function RemoveButton({
  groupId,
  member,
  onRemoved,
  onError,
}: {
  groupId: string
  member: GroupMember
  onRemoved: () => void
  onError: (message: string) => void
}) {
  const [pending, startTransition] = React.useTransition()
  const name = member.firstName || member.email
  const remove = () => {
    if (!window.confirm(`Fjerne ${name} fra gruppen? Kontoen beholdes, men hen mister tilgang til det som er delt med gruppen.`)) {
      return
    }
    startTransition(async () => {
      const result = await removeGroupMember({ groupId, userId: member.userId })
      if (result.ok) onRemoved()
      else onError(result.error)
    })
  }
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-8 text-vlfk-ink-muted hover:text-vlfk-ink"
      onClick={remove}
      disabled={pending}
      aria-label={`Fjern ${name} fra gruppen`}
    >
      <UserMinus className="size-4" />
    </Button>
  )
}

export function GroupMembers({
  groupId,
  groupName,
  members: initialMembers,
  users,
}: {
  groupId: string
  groupName: string
  members: GroupMember[]
  users: PickableUser[]
}) {
  const router = useRouter()
  // Removed members disappear right away; the server list follows on refresh.
  const [removed, setRemoved] = React.useState<string[]>([])
  const [error, setError] = React.useState<string | null>(null)
  const members = React.useMemo(
    () => initialMembers.filter((m) => !removed.includes(m.userId)),
    [initialMembers, removed]
  )
  const candidates = React.useMemo(() => {
    const inGroup = new Set(members.map((m) => m.userId))
    return users.filter((u) => !inGroup.has(u.id))
  }, [users, members])

  // The new members show up when the page data is refreshed. No success
  // message: the list itself shows the result.
  const onAdded = (userIds: string[]) => {
    setRemoved((ids) => ids.filter((id) => !userIds.includes(id)))
    setError(null)
    router.refresh()
  }

  return (
    <div className="rounded-xl border bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-6">
        <h3 className="text-base font-semibold text-vlfk-ink">
          Medlemmer <span className="font-normal text-vlfk-ink-muted tabular-nums">({members.length})</span>
        </h3>
        <AddMembersDialog groupId={groupId} groupName={groupName} candidates={candidates} onAdded={onAdded} />
      </div>

      {error && (
        <p role="alert" className="mx-4 mt-3 rounded-md bg-vlfk-rod-oransje/15 px-3 py-2 text-sm text-vlfk-ink sm:mx-6">
          {error}
        </p>
      )}

      <div className="px-4 pb-4 pt-3 sm:px-6">
        <Table>
          <TableHeader>
            <TableRow className="bg-vlfk-surface-muted hover:bg-vlfk-surface-muted">
              <TableHead className="text-xs text-vlfk-ink-muted sm:text-sm">Person</TableHead>
              <TableHead className="text-xs text-vlfk-ink-muted sm:text-sm">Rolle</TableHead>
              <TableHead className="hidden text-xs text-vlfk-ink-muted sm:table-cell sm:text-sm">Med siden</TableHead>
              <TableHead className="w-10">
                <span className="sr-only">Fjern</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-20 text-center text-sm text-vlfk-ink-muted">
                  Ingen medlemmer ennå.
                </TableCell>
              </TableRow>
            ) : (
              members.map((m) => (
                <TableRow key={m.userId}>
                  <TableCell className="max-w-[180px] text-xs sm:max-w-none sm:text-sm">
                    <span className="block truncate font-medium text-vlfk-ink">{m.firstName || m.email}</span>
                    {m.firstName && <span className="block truncate text-vlfk-ink-muted">{m.email}</span>}
                  </TableCell>
                  <TableCell>
                    <RoleTag role={m.role} />
                  </TableCell>
                  <TableCell className="hidden whitespace-nowrap text-xs text-vlfk-ink-muted sm:table-cell sm:text-sm">
                    {formatDate(m.joinedAt)}
                  </TableCell>
                  <TableCell className="text-right">
                    <RemoveButton
                      groupId={groupId}
                      member={m}
                      onRemoved={() => {
                        setRemoved((ids) => [...ids, m.userId])
                        setError(null)
                      }}
                      onError={setError}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
