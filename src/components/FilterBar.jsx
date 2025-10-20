import React from "react";

/**
 * Barre de filtre (All / Active / Completed)
 * Props:
 * - value: "all" | "active" | "completed"
 * - onChange(next)
 */
export default function FilterBar({ value, onChange }) {
    const opts = [
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "completed", label: "Completed" },
    ];

    return (
        <div className="filter-bar">
            <span className="filter-bar__label">Filter:</span>
            <div className="filter-bar__group">
                {opts.map((o) => (
                    <button
                        key={o.value}
                        className={`chip ${value === o.value ? "chip--active" : ""}`}
                        onClick={() => onChange(o.value)}
                    >
                        {o.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
