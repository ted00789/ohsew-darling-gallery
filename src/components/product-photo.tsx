import { useState, type PointerEvent } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ProductPhoto({ src, name, index }: { src: string; name: string; index: number }) {
  const [open, setOpen] = useState(false);
  const [enlarged, setEnlarged] = useState(true);
  const alt = `${name} — photo ${index + 1}`;

  function moveZoom(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    event.currentTarget.style.setProperty("--zoom-x", `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    event.currentTarget.style.setProperty("--zoom-y", `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  }

  return (
    <Dialog open={open} onOpenChange={(value) => { setOpen(value); setEnlarged(true); }}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="product-photo-trigger"
          aria-label={`Enlarge photo ${index + 1} of ${name}`}
          onPointerMove={moveZoom}
        >
          <img src={src} alt={alt} className="product-detail-photo" loading={index === 0 ? "eager" : "lazy"} draggable={false} />
          <span className="product-photo-zoom-icon" aria-hidden="true"><ZoomIn /></span>
        </Button>
      </DialogTrigger>
      <DialogContent className="product-photo-dialog" aria-describedby={undefined}>
        <div className="product-photo-toolbar">
          <DialogTitle>{name}</DialogTitle>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={enlarged ? "Fit photo" : "Zoom into photo"}
            title={enlarged ? "Fit photo" : "Zoom into photo"}
            onClick={() => setEnlarged((value) => !value)}
          >
            {enlarged ? <ZoomOut /> : <ZoomIn />}
          </Button>
        </div>
        <div className={`product-photo-viewer${enlarged ? " product-photo-viewer--enlarged" : ""}`}>
          <img src={src} alt={alt} draggable={false} />
        </div>
      </DialogContent>
    </Dialog>
  );
}