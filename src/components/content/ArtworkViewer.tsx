import { useState } from "react";
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut, Expand } from "lucide-react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ContentImage from "./ContentImage";
import ContentVideo from "./ContentVideo";
import useReducedMotion from "@/hooks/useReducedMotion";

export type Artwork = { id: string; file_url: string; alt_text: string; caption: string; media_type: string };
export default function ArtworkViewer({ images, title }: { images: Artwork[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const reduced = useReducedMotion();
  const image = active === null ? null : images[active];
  const go = (step: number) => { setActive((current) => current === null ? 0 : (current + step + images.length) % images.length); setZoom(false); };
  let touchX = 0;
  return <><div className="grid gap-8 md:grid-cols-2">{images.map((item, index) => <figure key={item.id} className={index === 0 ? "md:col-span-2" : ""}>
    {item.media_type === "video" ? <ContentVideo src={item.file_url} label={item.alt_text || title} /> : <Button variant="ghost" className="artwork-trigger relative h-auto w-full overflow-hidden rounded-md border border-border bg-muted p-0" onClick={() => { setActive(index); setZoom(false); }} aria-label={`View artwork ${index + 1}: ${item.alt_text || title}`}><ContentImage src={item.file_url} alt={item.alt_text || title} loading={index === 0 ? "eager" : "lazy"} className="max-h-[80svh] w-full object-contain" /><Expand className="absolute bottom-4 right-4 h-5 w-5 text-foreground" /></Button>}
    {item.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{item.caption}</figcaption>}
  </figure>)}</div><Dialog open={active !== null} onOpenChange={(open) => { if (!open) setActive(null); }}><DialogContent className="flex h-[94svh] max-w-[96vw] flex-col gap-3 p-4 pt-10" onKeyDown={(event) => { if (event.key === "ArrowRight") go(1); if (event.key === "ArrowLeft") go(-1); }}>
    <DialogTitle className="pr-8 text-base">{title}</DialogTitle><DialogDescription className="sr-only">{image?.alt_text || title}</DialogDescription>
    <div className="min-h-0 flex-1 overflow-auto" onTouchStart={(event) => { touchX = event.touches[0].clientX; }} onTouchEnd={(event) => { const delta = event.changedTouches[0].clientX - touchX; if (!zoom && Math.abs(delta) > 60) go(delta < 0 ? 1 : -1); }}>
      <LazyMotion features={domAnimation}>{image && <m.div key={image.id} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="h-full">{image.media_type === "video" ? <ContentVideo src={image.file_url} label={image.alt_text || title} /> : <ContentImage src={image.file_url} alt={image.alt_text || title} loading="eager" className={zoom ? "max-w-none" : "h-full w-full object-contain"} />}</m.div>}</LazyMotion>
    </div><div className="flex items-center justify-between gap-2"><Button variant="outline" size="icon" aria-label="Previous artwork" onClick={() => go(-1)} disabled={images.length < 2}><ArrowLeft className="h-4 w-4" /></Button><span className="text-sm text-muted-foreground">{(active ?? 0) + 1} / {images.length}</span><Button variant="outline" size="icon" aria-label={zoom ? "Fit artwork" : "Zoom artwork"} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}</Button><Button variant="outline" size="icon" aria-label="Next artwork" onClick={() => go(1)} disabled={images.length < 2}><ArrowRight className="h-4 w-4" /></Button></div>{image?.caption && <p className="text-sm text-muted-foreground">{image.caption}</p>}
  </DialogContent></Dialog></>;
}