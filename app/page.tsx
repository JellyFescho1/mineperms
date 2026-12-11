import StatCard from "@/components/StatCard";

// NOTE: these numbers are placeholder demo data. Wiring this page to Supabase
// is a two-step job once the schema is applied: (1) create a server-side
// Supabase client with the service role key (never the browser client), and
// (2) replace the hard-coded values below with counts from `servers`,
// `player_profiles`, and `groups`. See README "Menghubungkan dashboard ke Supabase".
const demoStats = {
  totalServers: 3,
  onlineServers: 2,
  totalPlayers: 482,
  totalGroups: 7,
  totalPermissions: 164,
};

const demoActivity = [
  { actor: "AdminSteve", action: "set permission mineperms.fly=true on group vip", time: "2m ago" },
  { actor: "AdminSteve", action: "created group mvp", time: "14m ago" },
  { actor: "System", action: "server 'survival-1' synced 12 pending changes", time: "22m ago" },
  { actor: "AdminAlex", action: "promoted PlayerOne on track default", time: "1h ago" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-[#8f8fa8] mt-1">
          Overview across all connected servers.{" "}
          <span className="text-[#8b5cf6]">Demo data - connect Supabase to populate live.</span>
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Total Servers" value={demoStats.totalServers} />
        <StatCard label="Online Servers" value={demoStats.onlineServers} hint="Last seen < 2 min" />
        <StatCard label="Registered Players" value={demoStats.totalPlayers} />
        <StatCard label="Groups" value={demoStats.totalGroups} />
        <StatCard label="Permission Nodes" value={demoStats.totalPermissions} />
      </div>

      <div className="mp-card p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Recent Activity</h2>
        <ul className="space-y-3">
          {demoActivity.map((item, i) => (
            <li key={i} className="flex items-center justify-between text-sm border-b border-[#1f1f30] pb-3 last:border-0 last:pb-0">
              <span className="text-[#e8e8f2]">
                <span className="text-[#22d3ee]">{item.actor}</span> {item.action}
              </span>
              <span className="text-xs text-[#8f8fa8]">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mp-card p-5">
        <h2 className="text-sm font-semibold text-white mb-2">Synchronization Status</h2>
        <p className="text-sm text-[#8f8fa8]">
          All servers are polling the backend normally. Command queue: <span className="text-white">0 pending</span>.
        </p>
      </div>
    </div>
  );
}
