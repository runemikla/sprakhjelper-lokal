import { AdminIntro, AdminNotice } from '@/components/admin/admin-intro'
import { GroupTable } from '@/components/admin/grupper/group-table'
import { groupFromRow } from '@/lib/admin/grupper'
import { requireAdminPage } from '@/lib/auth/require-admin-page'
import { createClient } from '@/lib/supabase/server'

// Admin pages always show the latest groups.
export const dynamic = 'force-dynamic'

const DESCRIPTION =
  'Alle grupper i Språkhjelp, med lærer, antall medlemmer og hva som er delt med gruppen. Åpne en gruppe for å se medlemmene og legge til eller fjerne personer.'

export default async function GrupperPage() {
  await requireAdminPage('/admin/grupper')

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('admin_list_groups')

  if (error) {
    console.error('Admin grupper:', error.message)
    return (
      <div className="space-y-6">
        <AdminIntro title="Grupper" description={DESCRIPTION} />
        <AdminNotice>
          Fant ikke gruppeoversikten i databasen. Kjør migrasjonen for grupper i admin i Supabase, så vises gruppene her.
        </AdminNotice>
      </div>
    )
  }

  const groups = ((data ?? []) as Record<string, unknown>[]).map(groupFromRow)

  return (
    <div className="space-y-4 sm:space-y-6">
      <AdminIntro title="Grupper" description={DESCRIPTION} />
      <GroupTable groups={groups} />
    </div>
  )
}
