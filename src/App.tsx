import DebugLab1 from "./DebugLab1"

interface TeamMember {
  id: number,
  name: string,
  role: string,
  isOnline: boolean
}

const teamMembers: TeamMember[] = [
  { id: 1, name: 'Emeka', role: 'Site Engineer', isOnline: true },
  { id: 2, name: 'Aisha', role: 'Logistics Lead', isOnline: false },
  { id: 3, name: 'Tunde', role: 'Field Driver', isOnline: true }
]

interface StatusBadgeProps {
  isOnline: boolean
}

function StatusBadge({ isOnline }: StatusBadgeProps) {
  return (
    <span className={isOnline ? 'inline-block px-2 py-0.5 text-xs font-medium rounded bg-green-100 text-green-700' : 'inline-block px-2 py-0.5 text-xs font-medium rounded bg-slate-200 text-slate-700'}>{isOnline ? 'Online' : 'Offline'}</span>
  )
}


interface UserCardProps {
  member: TeamMember
}

function UserCard({ member }: UserCardProps) {
  return (
    <section className="border rounded-lg p-4 space-y-1 max-w-sm">
      <h2 className="text-lg font-semibold">User Card</h2>
      <p>Name: {member.name}</p>
      <p>Role: {member.role}</p>
      <StatusBadge isOnline={member.isOnline} />
    </section>
  )
}

interface TeamSummaryProps {
  members: TeamMember[]
}

function TeamSummary({ members }: TeamSummaryProps) {
  const onlineCount = members.filter(m => m.isOnline).length
  return (
    <div className="flex gap-4 items-center text-sm bg-slate-100 rounded">
      <span>Total: {members.length}</span>
      <span>Online: {onlineCount}</span>
      {
        onlineCount === 0 && <span className="text-red-600 font-medium">All members offline!</span>
      }
    </div>
  )
}

interface TeamListProps {
  members: TeamMember[]
}

function TeamList({ members }: TeamListProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl">Team Members</h2>
      <p className="text-sm text-slate-600">Showing {members.length} members</p>
      {  
        members.length === 0 ? <p className="text-slate-500">No team members found.</p> : members.map(m => (<UserCard key={m.id} member={m} />))
      }
    </section>
  )
}

const emptyTeam: TeamMember[] = []
function App() {
  return (
    <main className="p-6 space-y-4">
      <h1>Team Directory</h1>
      <TeamSummary members={teamMembers} />
      <TeamList members={teamMembers} />

      <hr className="my-6" />
      <h2 className="text-xl font-bold">Empty State Check</h2>
      <TeamSummary members={emptyTeam} />
      <TeamList members={emptyTeam} />

      <DebugLab1 />
    </main>
  )
}

export default App
