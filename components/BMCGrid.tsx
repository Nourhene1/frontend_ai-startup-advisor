import type { BusinessModelCanvas } from "@/lib/types";

interface BMCGridProps {
  bmc: BusinessModelCanvas;
}

function Cell({
  label,
  items,
  className = "",
}: {
  label: string;
  items: string[];
  className?: string;
}) {
  return (
    <div className={`paper-texture flex flex-col gap-2 border border-ink-line/40 bg-paper p-4 ${className}`}>
      <span className="font-mono text-[10px] uppercase tracking-widest text-text-on-paper-muted">
        {label}
      </span>
      <ul className="flex flex-col gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm leading-snug text-text-on-paper">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Grille fidèle au Business Model Canvas d'Osterwalder (9 blocs).
 * Disposition desktop : la grille classique en colonnes.
 * Disposition mobile : empilement vertical dans l'ordre logique de lecture.
 */
export function BMCGrid({ bmc }: BMCGridProps) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-5 md:grid-rows-3">
      <Cell label="Partenaires clés" items={bmc.key_partnerships} className="md:col-span-1 md:row-span-2" />
      <Cell label="Activités clés" items={bmc.key_activities} className="md:col-span-1 md:row-span-1" />
      <Cell
        label="Proposition de valeur"
        items={bmc.value_proposition}
        className="md:col-span-1 md:row-span-2 bg-sage/15 border-sage/40"
      />
      <Cell label="Relation client" items={bmc.customer_relationships} className="md:col-span-1 md:row-span-1" />
      <Cell label="Segments clients" items={bmc.customer_segments} className="md:col-span-1 md:row-span-2" />

      <Cell label="Ressources clés" items={bmc.key_resources} className="md:col-span-1 md:row-span-1" />
      <Cell label="Canaux" items={bmc.channels} className="md:col-span-1 md:row-span-1" />

      <Cell label="Structure de coûts" items={bmc.cost_structure} className="md:col-span-2 md:row-span-1" />
      <Cell
        label="Sources de revenus"
        items={bmc.revenue_streams}
        className="md:col-span-3 md:row-span-1 bg-sage/15 border-sage/40"
      />
    </div>
  );
}
