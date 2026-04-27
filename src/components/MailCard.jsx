import { colorFor, mockTime, mockTag } from "../constants/theme";
import { AvatarStack } from "./atoms";

export function MailCard({
  item, index, isSelected, isActive, anySelected,
  selectedUsers, onCardClick, onToggleSelect, onToggleUser,
}) {
  const users  = item.users ?? [];
  const tag    = mockTag(index);
  const time   = mockTime(index);
  const isRead = index > 2;

  const cardBg     = isActive ? "#f0f3ff" : isSelected ? "#f5f7ff" : "#fff";
  const cardBorder = isActive || isSelected ? "var(--accent)" : "var(--border)";
  const cardShadow = isActive || isSelected ? "0 0 0 3px var(--accent-dim)" : "none";

  return (
    <div
      className={`card-in mail-card-row${isSelected ? " is-selected" : ""}`}
      onClick={(e) => onCardClick(item.id, e)}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "0 16px", height: 64,
        background: cardBg,
        borderRadius: "var(--radius)",
        border: `1.5px solid ${cardBorder}`,
        marginBottom: 4, cursor: "pointer",
        transition: "border-color .15s, box-shadow .15s, background .15s",
        boxShadow: cardShadow,
        userSelect: "none",
        animationDelay: `${index * 25}ms`,
      }}
    >
      <div className="owner-area">
        <div className="owner-circle">
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: colorFor(item.owner ?? ""),
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: "#fff",
            boxShadow: `0 2px 6px ${colorFor(item.owner ?? "")}55`,
          }}>
            {item.owner ?? "?"}
          </div>
        </div>

        <div className="cbx-layer">
          <input
            type="checkbox"
            className="mc-cbx"
            checked={isSelected}
            onChange={() => onToggleSelect(item.id)}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Selecionar ${item.name}`}
          />
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <span style={{
          fontSize: 13.5,
          fontWeight: isRead ? 500 : 700,
          color: isRead ? "var(--text2)" : "var(--text)",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>
          {item.name ?? "—"}
        </span>
        <span style={{
          fontSize: 12.5,
          color: isRead ? "var(--text3)" : "var(--text2)",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>
          {item.subject ?? "—"}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
        {anySelected
          ? users.map((u, ui) => {
              const checked = selectedUsers?.has(u) ?? false;
              return (
                <div
                  key={ui}
                  style={{ width: 24, height: 24, marginLeft: ui ? -6 : 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                  title={u}
                >
                  <input
                    type="checkbox"
                    className="mc-ucbx"
                    checked={checked}
                    onChange={() => onToggleUser(item.id, u)}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Selecionar usuário ${u}`}
                  />
                </div>
              );
            })
          : <AvatarStack users={users} size={24} max={4} />
        }
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0, minWidth: 60 }}>
        <span style={{ fontSize: 11, color: "var(--text3)", whiteSpace: "nowrap" }}>{time}</span>
        {tag
          ? <span style={{ display: "inline-flex", padding: "2px 7px", borderRadius: 10, fontSize: 10, fontWeight: 600, background: "#eef1fd", color: "var(--accent)" }}>{tag}</span>
          : <div style={{ height: 18 }} />
        }
      </div>

      <div style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, background: isRead ? "transparent" : "var(--accent)" }} />
    </div>
  );
}
