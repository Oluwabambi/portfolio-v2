import { useEffect, useRef, useState } from "react";
import useTheme from "../hooks/useTheme";

const ThemeSwitcher = () => {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const activeTheme = themes.find((item) => item.id === theme) || themes[0];

  return (
    <div className={`theme-switcher${open ? " is-open" : ""}`} ref={rootRef}>
      <div
        className="theme-panel"
        role="dialog"
        aria-label="Choose theme"
        aria-hidden={!open}
      >
        <div className="theme-panel-header">
          <p className="theme-panel-title">Theme</p>
          <p className="theme-panel-subtitle">{activeTheme.label}</p>
        </div>

        <div className="theme-options" role="listbox" aria-label="Theme options">
          {themes.map((item) => {
            const selected = item.id === theme;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={selected}
                className={`theme-option${selected ? " is-active" : ""}`}
                onClick={() => {
                  setTheme(item.id);
                  setOpen(false);
                }}
              >
                <span className="theme-swatch" aria-hidden="true">
                  <span style={{ background: item.swatch[0] }} />
                  <span style={{ background: item.swatch[1] }} />
                  <span style={{ background: item.swatch[2] }} />
                </span>
                <span className="theme-option-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="theme-fab"
        aria-label={open ? "Close theme menu" : "Open theme menu"}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="theme-fab-orbits" aria-hidden="true">
          <span style={{ background: activeTheme.swatch[0] }} />
          <span style={{ background: activeTheme.swatch[1] }} />
          <span style={{ background: activeTheme.swatch[2] }} />
        </span>
        <i className={`fa-solid ${open ? "fa-xmark" : "fa-palette"}`} />
      </button>
    </div>
  );
};

export default ThemeSwitcher;
