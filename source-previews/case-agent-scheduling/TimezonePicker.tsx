import { useEffect, useRef, useState } from "react";
import { AutoComplete } from "@picsart/design-system/components/AutoComplete";
import { Button } from "@picsart/design-system/components/Button";
import { IconChevronDown } from "@picsart/design-system/foundation/icons/IconChevronDown";
import { Text } from "@picsart/design-system/components/Text";
import styles from "./TimezonePicker.module.scss";

const countries: Record<string, string> = {
  "Europe/London": "United Kingdom", "America/New_York": "United States",
  "America/Los_Angeles": "United States", "America/Chicago": "United States",
  "Europe/Paris": "France", "Europe/Berlin": "Germany", "Asia/Yerevan": "Armenia",
  "Asia/Tokyo": "Japan", "Asia/Dubai": "United Arab Emirates", "Asia/Kolkata": "India",
  "Asia/Calcutta": "India", "Australia/Sydney": "Australia", "UTC": "Coordinated Universal Time",
};
const label = (zone: string) => `${zone.split("/").pop()!.replaceAll("_", " ")}${countries[zone] ? ` · ${countries[zone]}` : ` · ${zone.split("/")[0]}`}`;
const getLabel = (option: { id: string; label: string }) => option.label;

export default function TimezonePicker({ value, onChange }: { value: string; onChange: (zone: string) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLDivElement>(null);
  const [options] = useState(() => {
    const zones = (Intl as any).supportedValuesOf?.("timeZone") as string[] | undefined;
    return Array.from(new Set([value, "UTC", ...Object.keys(countries), ...(zones || [])]))
      .map(id => ({ id, label: label(id) }));
  });
  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => trigger.current?.querySelector("button")?.focus());
  };
  const select = (id: string) => { onChange(id); close(); };
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const input = root.current?.querySelector<HTMLInputElement>('input[role="combobox"]');
      input?.setAttribute("aria-label", "Search time zones");
      input?.focus();
      input?.click();
    });
    const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))close(false)};
    document.addEventListener('pointerdown',outside);
    return () => {cancelAnimationFrame(frame);document.removeEventListener('pointerdown',outside)};
  }, [open]);
  return <div ref={root} className={styles.root} onKeyDownCapture={event => {
    if (!open) return;
    if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(); }
    // This Cascade release renders results as buttons with mouse selection.
    // Keep those same results usable from the keyboard in this prototype.
    const buttons = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('.auto-complete__menu button') || []);
    if (["ArrowDown", "ArrowUp"].includes(event.key) && buttons.length) {
      event.preventDefault();
      const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
      const next = current < 0 ? (event.key === "ArrowDown" ? 0 : buttons.length - 1) : (current + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next]?.focus();
      buttons[next]?.scrollIntoView({ block: "nearest" });
    }
    if (["Enter", " "].includes(event.key) && buttons.includes(event.target as HTMLButtonElement)) {
      const option = options.find(item => item.label === (event.target as HTMLElement).textContent);
      if (option) { event.preventDefault(); event.stopPropagation(); select(option.id); }
    }
  }}>
    <div ref={trigger} className={styles.summary}>
      <Button id="task-zone" skin="neutral" isFullWidth className={styles.trigger}
        endIcon={IconChevronDown} aria-expanded={open} aria-controls={open ? "timezone-search" : undefined}
        aria-label={`Time zone: ${label(value)}`} onMouseDown={event => { if(open)event.preventDefault(); }}
        onClick={() => open ? close() : setOpen(true)} dataTestId="zone-select">{label(value)}</Button>
    </div>
    {open && <div id="timezone-search" className={styles.editor}>
      <AutoComplete options={options} getOptionLabel={getLabel}
        placeholder="Search city or country" maxVisibleOptions={3} isResetEnabled
        noOptionTitle="No time zones found" noOptionText="Try another city or country."
        onChange={option => { if (option && !Array.isArray(option)) select(option.id); }}
        dataTestId="timezone-autocomplete" />
    </div>}
  </div>;
}
