'use client'

import * as React from 'react'
import Link from 'next/link'
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, Search, UserRound, UsersRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatDate, type AdminGroup } from '@/lib/admin/grupper'
import { cn } from '@/lib/utils'

// «Grupper»: every group with its teacher, members and shared content, in the
// same card and table layout as «Brukere». A row opens the group.

function StatsCards({ groups }: { groups: AdminGroup[] }) {
  const sum = (pick: (g: AdminGroup) => number) => groups.reduce((total, g) => total + pick(g), 0)
  const stats = [
    { title: 'Grupper', icon: UsersRound, value: groups.length, color: 'bg-vlfk-lilla' },
    { title: 'Medlemskap', icon: UserRound, value: sum((g) => g.memberCount), color: 'bg-vlfk-lyseblaa' },
    { title: 'Lærere med grupper', icon: GraduationCap, value: new Set(groups.map((g) => g.ownerId)).size, color: 'bg-vlfk-lysegronn' },
    { title: 'Delte ordlister', icon: BookOpen, value: sum((g) => g.wordListCount), color: 'bg-vlfk-lys-rosa' },
  ]
  return (
    <div className="rounded-xl border bg-white">
      <div className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(-n+2)]:border-b-0 [&>*:nth-child(odd)]:border-r lg:[&>*:nth-child(odd)]:border-r-0">
        {stats.map((stat) => (
          <div key={stat.title} className="space-y-3 p-4 sm:p-6">
            <div className="flex items-center gap-2 text-vlfk-ink-muted">
              <span className={cn('flex size-7 items-center justify-center rounded-md text-vlfk-ink', stat.color)}>
                <stat.icon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium sm:text-sm">{stat.title}</span>
            </div>
            <p className="text-2xl font-semibold tracking-tight text-vlfk-ink tabular-nums sm:text-[28px]">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function GroupTable({ groups }: { groups: AdminGroup[] }) {
  const [query, setQuery] = React.useState('')
  const [page, setPage] = React.useState(1)
  const pageSize = 15

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return groups
    return groups.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.accessCode.toLowerCase().includes(q) ||
        g.ownerEmail.toLowerCase().includes(q) ||
        (g.ownerName ?? '').toLowerCase().includes(q)
    )
  }, [groups, query])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize)
  React.useEffect(() => setPage(1), [query])

  return (
    <>
      <StatsCards groups={groups} />

      <div className="rounded-xl border bg-white">
        <div className="flex flex-wrap items-center gap-3 px-4 pt-4 sm:px-6">
          <div className="relative min-w-0 flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-vlfk-ink-muted" aria-hidden="true" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Søk på gruppe, kode eller lærer"
              aria-label="Søk etter gruppe"
              className="h-9 pl-9 text-base sm:text-sm"
            />
          </div>
        </div>

        <div className="px-4 pb-4 pt-3 sm:px-6">
          <Table>
            <TableHeader>
              <TableRow className="bg-vlfk-surface-muted hover:bg-vlfk-surface-muted">
                <TableHead className="text-xs text-vlfk-ink-muted sm:text-sm">Gruppe</TableHead>
                <TableHead className="hidden text-xs text-vlfk-ink-muted sm:table-cell sm:text-sm">Lærer</TableHead>
                <TableHead className="text-xs text-vlfk-ink-muted sm:text-sm">Medlemmer</TableHead>
                <TableHead className="hidden text-xs text-vlfk-ink-muted sm:text-sm md:table-cell">Ordlister</TableHead>
                <TableHead className="hidden text-xs text-vlfk-ink-muted sm:text-sm md:table-cell">Snakkeboter</TableHead>
                <TableHead className="hidden text-xs text-vlfk-ink-muted sm:text-sm lg:table-cell">Opprettet</TableHead>
                <TableHead className="w-8">
                  <span className="sr-only">Åpne</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-20 text-center text-sm text-vlfk-ink-muted">
                    {groups.length === 0 ? 'Det finnes ingen grupper ennå.' : 'Fant ingen grupper.'}
                  </TableCell>
                </TableRow>
              ) : (
                shown.map((g) => (
                  // The link in the first cell covers the whole row.
                  <TableRow key={g.id} className="relative cursor-pointer">
                    <TableCell className="max-w-[200px] text-xs sm:max-w-none sm:text-sm">
                      <Link
                        href={`/admin/grupper/${g.id}`}
                        className="block truncate font-medium text-vlfk-ink after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-vlfk-ink"
                      >
                        {g.name}
                      </Link>
                      <span className="block truncate text-vlfk-ink-muted">
                        <span className="font-mono tracking-wider">{g.accessCode}</span>
                        <span className="sm:hidden"> · {g.ownerName || g.ownerEmail}</span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden max-w-[220px] text-xs sm:table-cell sm:text-sm">
                      <span className="block truncate text-vlfk-ink">{g.ownerName || g.ownerEmail || '–'}</span>
                      {g.ownerName && <span className="block truncate text-vlfk-ink-muted">{g.ownerEmail}</span>}
                    </TableCell>
                    <TableCell className="text-xs text-vlfk-ink tabular-nums sm:text-sm">{g.memberCount}</TableCell>
                    <TableCell className="hidden text-xs text-vlfk-ink tabular-nums sm:text-sm md:table-cell">
                      {g.wordListCount}
                    </TableCell>
                    <TableCell className="hidden text-xs text-vlfk-ink tabular-nums sm:text-sm md:table-cell">
                      {g.chatbotCount}
                    </TableCell>
                    <TableCell className="hidden whitespace-nowrap text-xs text-vlfk-ink-muted sm:text-sm lg:table-cell">
                      {formatDate(g.createdAt)}
                    </TableCell>
                    <TableCell className="text-right text-vlfk-ink-muted">
                      <ChevronRight className="ml-auto size-4" aria-hidden="true" />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-vlfk-ink-muted sm:px-6">
          <span>
            {filtered.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filtered.length)} av {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Forrige side"
            >
              <ChevronLeft className="size-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-7"
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page === pages}
              aria-label="Neste side"
            >
              <ChevronRight className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
