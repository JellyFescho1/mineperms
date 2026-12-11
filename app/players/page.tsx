"use client";

import { useState } from "react";

type PlayerRow = {
  uuid: string;
  name: string;
  primaryGroup: string;
  lastSeen: string;
};

const demoPlayers: PlayerRow[] = [
  { uuid: "f84c6a79-...-e4ed", name: "Notch", primaryGroup: "admin", lastSeen: "online" },
  { uuid: "069a79f4-...-29e3", name: "PlayerOne", primaryGroup: "vip", lastSeen: "3m ago" },
  { uuid: "61699b2e-...-7a61", name: "Builder22", primaryGroup: "member", lastSeen: "2h ago" },
  { uuid: "853c80ef-...-4b6c", name: "Newbie", primaryGroup: "default", lastSeen: "1d ago" },
];

export default function PlayersPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PlayerRow | null>(null);

  const filtered = demoPlayers.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Players</h1>
        <p className="text-sm text-[#8f8fa8] mt-1">
          Demo data - queries <code>player_profiles</code> joined with <code>player_groups</code> once wired to Supabase.
        </p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by player name..."
        className="w-full max-w-sm bg-[#13131f] border border-[#26263a] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#8f8fa8] focus:outline-none focus:border-[#8b5cf6]"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 mp-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#26263a] text-left text-[#8f8fa8]">
                <th className="px-4 py-3 font-medium">Player</th>
                <th className="px-4 py-3 font-medium">Primary Group</th>
                <th className="px-4 py-3 font-medium">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.uuid}
                  onClick={() => setSelected(p)}
                  className={`cursor-pointer border-b border-[#1f1f30] last:border-0 hover:bg-[#161624] ${
                    selected?.uuid === p.uuid ? "bg-[#161624]" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-[#8f8fa8]">{p.primaryGroup}</td>
                  <td className="px-4 py-3 text-[#8f8fa8]">{p.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mp-card p-5">
          <h2 className="text-sm font-semibold text-white mb-3">Player Details</h2>
          {!selected ? (
            <p className="text-sm text-[#8f8fa8]">Select a player to view details.</p>
          ) : (
            <div className="space-y-2 text-sm">
              <p><span className="text-[#8f8fa8]">Name:</span> <span className="text-white">{selected.name}</span></p>
              <p><span className="text-[#8f8fa8]">UUID:</span> <span className="text-white font-mono text-xs">{selected.uuid}</span></p>
              <p><span className="text-[#8f8fa8]">Primary group:</span> <span className="text-white">{selected.primaryGroup}</span></p>
              <p><span className="text-[#8f8fa8]">Status:</span> <span className="text-white">{selected.lastSeen}</span></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
