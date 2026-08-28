import { useCallback, useEffect, useState } from "react";
import { History, Loader2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { listRevisions, restoreRevision, type ProductRevision } from "@/lib/revisions";

interface Props {
  productId: string;
  /** Called after a restore so the editor can reload the live row. */
  onRestored: () => void;
}

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

const summarise = (snapshot: Record<string, unknown>) => {
  const specs = Array.isArray(snapshot.specs) ? snapshot.specs.length : 0;
  const images = Array.isArray(snapshot.images) ? snapshot.images.length : 0;
  return `${String(snapshot.title ?? "Untitled")} · ${specs} spec${specs === 1 ? "" : "s"} · ${images} photo${images === 1 ? "" : "s"} · ${String(snapshot.status ?? "draft")}`;
};

/** Version history for the spec editor — every save is snapshotted and restorable. */
export function RevisionHistory({ productId, onRestored }: Props) {
  const [rows, setRows] = useState<ProductRevision[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [restoringId, setRestoringId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await listRevisions(productId));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load history");
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    load();
  }, [load]);

  const restore = async (revision: ProductRevision) => {
    setRestoringId(revision.id);
    try {
      await restoreRevision(revision);
      toast.success("Reverted to the selected version");
      await load();
      onRestored();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Restore failed");
    } finally {
      setRestoringId(null);
    }
  };

  return (
    <div className="border rounded-md">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm"
      >
        <span className="flex items-center gap-2 font-semibold">
          <History className="h-4 w-4" /> Revision history
        </span>
        <span className="text-xs text-muted-foreground">
          {loading ? "…" : `${rows.length} version${rows.length === 1 ? "" : "s"}`}
        </span>
      </button>

      {open && (
        <div className="border-t px-4 py-3 space-y-2">
          {loading ? (
            <div className="flex justify-center py-4">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          ) : rows.length === 0 ? (
            <p className="text-xs text-muted-foreground py-2">
              No earlier versions yet. A snapshot is stored automatically each time you save.
            </p>
          ) : (
            rows.map((rev, i) => (
              <div
                key={rev.id}
                className="flex items-center gap-3 rounded border px-3 py-2 text-xs"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-medium">
                    {when(rev.created_at)}
                    {i === 0 && (
                      <span className="ml-2 text-muted-foreground">(most recent)</span>
                    )}
                  </div>
                  <div className="text-muted-foreground truncate">{summarise(rev.snapshot)}</div>
                  {rev.note && <div className="text-muted-foreground/80 truncate">{rev.note}</div>}
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={!!restoringId}
                  onClick={() => restore(rev)}
                >
                  {restoringId === rev.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Undo2 className="h-3 w-3" />
                  )}
                  Restore
                </Button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
