"use client";
import { useRef, useState, type ReactNode, type KeyboardEvent } from "react";
type Family = { id: string; name: string; hint: string; icon: ReactNode };
export default function WindowFamilyTabs({
  families,
  children,
}: {
  families: Family[];
  children: ReactNode[];
}) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % families.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + families.length) % families.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = families.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  return (
    <>
      <div
        className="home-library-tabs"
        role="tablist"
        aria-label="Explore architectural window families"
      >
        {families.map((family, index) => (
          <button
            key={family.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            id={`family-tab-${family.id}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={`family-panel-${family.id}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => move(event, index)}
          >
            <span className="home-library-tab-number" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="home-library-tab-name">
              {family.name}
              <small>{family.hint}</small>
            </span>
            <span className="home-library-tab-drawing" aria-hidden="true">
              {family.icon}
            </span>
          </button>
        ))}
      </div>
      {families.map((family, index) => (
        <div
          key={family.id}
          id={`family-panel-${family.id}`}
          role="tabpanel"
          aria-labelledby={`family-tab-${family.id}`}
          tabIndex={0}
          className={`home-library-panel home-library-${family.id}`}
          data-active={selected === index}
        >
          {children[index]}
        </div>
      ))}
      <noscript>
        <style>{`.home-library-tabs{display:none!important}.home-library-panel[data-active="false"]{display:block!important}.home-library-panel+.home-library-panel{margin-top:2rem}`}</style>
      </noscript>
    </>
  );
}
