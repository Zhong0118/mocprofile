import { useId, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useSite } from '@/site/context';
import { projectTarget } from '@/site/links';
import { aboutPath } from '@/routing/paths';
import { DUR, EASE, indicatorTransition } from '@/motion';

const DIRECTION_PREVIEW: Record<string, { src: string; zhAlt: string; enAlt: string }> = {
  'local-tools': {
    src: '/images/sandglass-today.webp',
    zhAlt: '流沙 Sandglass 本地项目推进工作台界面',
    enAlt: 'Sandglass local-first project workbench screenshot',
  },
  'agent-security': {
    src: '/images/workflow-arch.svg',
    zhAlt: 'Agent 工具调用隔离与权限边界示意图',
    enAlt: 'Agent tool boundary and workflow isolation diagram',
  },
  'multi-agent': {
    src: '/images/neoread-pdf-bilingual.webp',
    zhAlt: '文献双语对照阅读与 AI 助读界面',
    enAlt: 'Bilingual paper reading and AI assistant interface',
  },
};

/**
 * Interactive focus-area preview card in the hero: segmented tablist + real visual preview +
 * guiding question + linked public projects. Fully accessible via keyboard and SSR-visible.
 */
export function ResearchMap() {
  const { bundle, locale, t } = useSite();
  const ui = t.ui.hero;
  const directions = bundle.directions.slice(0, 3);
  const [selected, setSelected] = useState(0);
  const base = useId();
  const tabId = (i: number) => `${base}-tab-${i}`;
  const panelId = `${base}-panel`;
  if (directions.length === 0) return null;

  const current = directions[selected];
  const text = t.directions[current.id];
  const preview = DIRECTION_PREVIEW[current.id] ?? DIRECTION_PREVIEW['local-tools'];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = directions.length;
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const index = (next + n) % n;
    setSelected(index);
    document.getElementById(tabId(index))?.focus();
  };

  return (
    <div className="card h-full justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="t-caption font-semibold text-fg-2">{t.ui.modules.research}</h2>
        <span className="sec-badge">0{selected + 1} / 0{directions.length}</span>
      </div>

      <div role="tablist" aria-label={ui.directionsLabel} className="focus-tabs">
        {directions.map((d, i) => {
          const active = i === selected;
          return (
            <button
              key={d.id}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              className="focus-tab"
              onClick={() => setSelected(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {active && <m.span layoutId="map-indicator" className="node-indicator" transition={indicatorTransition} />}
              <span className="node-label">{t.directions[d.id].label}</span>
            </button>
          );
        })}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(selected)} tabIndex={0} className="flex flex-1 flex-col justify-between gap-3">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2, transition: { duration: DUR.exit, ease: EASE } }}
            transition={{ duration: DUR.feedback, ease: EASE }}
            className="flex flex-1 flex-col justify-between gap-3"
          >
            <div className="focus-shot">
              <img
                src={preview.src}
                alt={locale === 'zh' ? preview.zhAlt : preview.enAlt}
                width={800}
                height={500}
                loading="eager"
              />
            </div>
            <p className="t-small text-fg-2">{text.question}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="t-caption text-muted">{ui.relatedWork}</span>
              {current.projectIds.map((pid) => {
                const target = projectTarget(bundle, locale, pid);
                const name = bundle.projects.find((p) => p.id === pid)?.name;
                return (
                  target && (
                    <Link key={pid} to={target.href} className="prose-link t-meta inline-flex min-h-8 items-center" lang="en">
                      {name}
                    </Link>
                  )
                );
              })}
              <Link to={`${aboutPath(locale)}#research`} className="t-meta ml-auto inline-flex min-h-8 items-center gap-1 text-fg-2 hover:text-accent">
                {ui.viewAllInDirection}
                <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
              </Link>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
