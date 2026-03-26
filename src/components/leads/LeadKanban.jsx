import { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  useDroppable,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { LEAD_STAGES, LEAD_STAGE_ORDER } from '../../lib/constants';
import { useLeads, useUpdateLead } from '../../hooks/useLeads';
import LeadCard from './LeadCard';

/* ───── Sortable Card Wrapper ───── */
function SortableLeadCard({ lead, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lead.id, data: { lead } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <LeadCard
      ref={setNodeRef}
      lead={lead}
      onClick={onClick}
      style={style}
      attributes={attributes}
      listeners={listeners}
      isDragging={isDragging}
    />
  );
}

/* ───── Droppable Column ───── */
function KanbanColumn({ stageKey, leads, onCardClick }) {
  const stage = LEAD_STAGES[stageKey];
  const { setNodeRef } = useDroppable({ id: stageKey });
  const ids = useMemo(() => leads.map((l) => l.id), [leads]);

  return (
    <div className="flex flex-col min-w-[250px] max-w-[280px] shrink-0">
      {/* Column header */}
      <div className="flex items-center gap-2 px-3 py-2.5 rounded-t-lg" style={{ borderBottom: `2px solid ${stage.accent}` }}>
        <span className={`text-sm font-semibold ${stage.color}`}>{stage.label}</span>
        <span className="ml-auto inline-flex items-center justify-center rounded-full bg-bg-tertiary text-text-secondary text-xs font-medium px-2 py-0.5">
          {leads.length}
        </span>
      </div>

      {/* Card list */}
      <div
        ref={setNodeRef}
        className="flex-1 overflow-y-auto space-y-2 p-2 bg-bg-primary/40 rounded-b-lg min-h-[120px]"
      >
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {leads.map((lead) => (
            <SortableLeadCard key={lead.id} lead={lead} onClick={onCardClick} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

/* ───── Kanban Board ───── */
export default function LeadKanban({ onCardClick, search }) {
  const { data: leads = [] } = useLeads(search ? { search } : {});
  const updateLead = useUpdateLead();
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Group leads by stage
  const columns = useMemo(() => {
    const grouped = {};
    LEAD_STAGE_ORDER.forEach((s) => {
      grouped[s] = [];
    });
    leads.forEach((lead) => {
      const stage = lead.stage || 'new';
      if (grouped[stage]) {
        grouped[stage].push(lead);
      }
    });
    return grouped;
  }, [leads]);

  const activeLead = useMemo(
    () => leads.find((l) => l.id === activeId),
    [activeId, leads]
  );

  function findStageForCard(id) {
    for (const stage of LEAD_STAGE_ORDER) {
      if (columns[stage].some((l) => l.id === id)) return stage;
    }
    return null;
  }

  function handleDragStart(event) {
    setActiveId(event.active.id);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeStage = findStageForCard(active.id);
    // Determine target stage: if dropped on a column directly or on a card within a column
    let overStage = LEAD_STAGE_ORDER.includes(over.id)
      ? over.id
      : findStageForCard(over.id);

    if (!activeStage || !overStage) return;

    if (activeStage !== overStage) {
      updateLead.mutate({ id: active.id, stage: overStage });
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 h-full">
        {LEAD_STAGE_ORDER.map((stageKey) => (
          <KanbanColumn
            key={stageKey}
            stageKey={stageKey}
            leads={columns[stageKey]}
            onCardClick={onCardClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeLead ? (
          <LeadCard lead={activeLead} isDragging />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
