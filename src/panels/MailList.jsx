import { useLang } from "../hooks";
import { MailCard } from "../components/MailCard";
import { EmptyState, Spinner } from "../components/atoms";

const InboxIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#c5cbdb" strokeWidth="1.5" strokeLinecap="round">
    <path d="M22 12h-6l-2 3h-4l-2-3H2"/>
    <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/>
  </svg>
);

export function MailList({
  items, loading, hasFolder, searchQuery,
  selectedItems, selectedUsers, activeDetailId,
  onCardClick, onToggleSelect, onToggleUser,
}) {
  const { t } = useLang();

  const filtered = searchQuery
    ? items.filter((it) =>
        (it.name ?? "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (it.subject ?? "").toLowerCase().includes(searchQuery.toLowerCase())
      )
    : items;

  const anySelected = selectedItems.size > 0;

  if (!hasFolder) {
    return (
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <EmptyState icon={<InboxIcon />} text={t.selectFolder} />
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
        {Array(6).fill(null).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 64, marginBottom: 4 }} />
        ))}
      </div>
    );
  }

  if (!filtered.length) {
    return (
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <EmptyState icon={<InboxIcon />} text={t.noMessages} />
      </div>
    );
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
      {filtered.map((item, idx) => (
        <MailCard
          key={item.id}
          item={item}
          index={idx}
          isSelected={selectedItems.has(item.id)}
          isActive={activeDetailId === item.id}
          anySelected={anySelected}
          selectedUsers={selectedUsers[item.id]}
          onCardClick={onCardClick}
          onToggleSelect={onToggleSelect}
          onToggleUser={onToggleUser}
        />
      ))}
    </div>
  );
}
