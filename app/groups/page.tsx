"use client";

import { useState } from "react";

type Group = {
  name: string;
  weight: number;
  prefix: string;
  parents: string[];
};

const initialGroups: Group[] = [
  { name: "default", weight: 0, prefix: "", parents: [] },
  { name: "member", weight: 10, prefix: "&7[Member]", parents: ["default"] },
  { name: "vip", weight: 20, prefix: "&b[VIP]", parents: ["member"] },
  { name: "admin", weight: 100, prefix: "&c[Admin]", parents: [] },
];

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");

  const filtered = groups.filter((g) => g.name.toLowerCase().includes(query.toLowerCase()));

  function createGroup() {
    const name = newName.trim().toLowerCase();
    if (!name) return;
    if (groups.some((g) => g.name === name)) return;
    setGroups([...groups, { name, weight: 0, prefix: "", parents: [] }]);
    setNewName("");
    setShowModal(false);
  }

  function deleteGroup(name: string) {
    setGroups(groups.filter((g) => g.name !== name));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Groups</h1>
          <p className="text-sm text-[#8f8fa8] mt-1">
            Local demo state - wire up to the <code>groups</code> / <code>group_permissions</code> tables to persist.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="mp-gradient-bg text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
        >
          + Create Group
        </button>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search groups..."
        className="w-full max-w-sm bg-[#13131f] border border-[#26263a] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#8f8fa8] focus:outline-none focus:border-[#8b5cf6]"
      />

      <div className="mp-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#26263a] text-left text-[#8f8fa8]">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Weight</th>
              <th className="px-4 py-3 font-medium">Prefix</th>
              <th className="px-4 py-3 font-medium">Parents</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[#8f8fa8]">
                  No groups match &quot;{query}&quot;.
                </td>
              </tr>
            )}
            {filtered.map((g) => (
              <tr key={g.name} className="border-b border-[#1f1f30] last:border-0 hover:bg-[#161624]">
                <td className="px-4 py-3 text-white font-medium">{g.name}</td>
                <td className="px-4 py-3 text-[#8f8fa8]">{g.weight}</td>
                <td className="px-4 py-3 text-[#8f8fa8]">{g.prefix || "-"}</td>
                <td className="px-4 py-3 text-[#8f8fa8]">{g.parents.join(", ") || "-"}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => deleteGroup(g.name)}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="mp-card p-6 w-full max-w-sm">
            <h2 className="text-white font-semibold mb-4">Create Group</h2>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Group name"
              autoFocus
              className="w-full bg-[#0e0e18] border border-[#26263a] rounded-lg px-3 py-2 text-sm text-white mb-4 focus:outline-none focus:border-[#8b5cf6]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-2 text-sm text-[#8f8fa8] hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={createGroup}
                className="mp-gradient-bg text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
