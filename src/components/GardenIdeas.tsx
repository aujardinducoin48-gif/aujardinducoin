import { useRef, useState, type FormEvent } from "react";
import { Sparkles, ImagePlus, X } from "lucide-react";

async function toDataUrl(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1024 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}

function renderMd(text: string) {
  return text.split("\n").map((line, i) => {
    const clean = line.replace(/\*\*(.+?)\*\*/g, "$1");
    if (/^#{1,4}\s/.test(line)) return <h3 key={i} className="mt-4 text-xl text-primary">{clean.replace(/^#+\s/, "")}</h3>;
    if (/^\s*[-*•]\s/.test(line)) return <li key={i} className="ml-5 list-disc">{clean.replace(/^\s*[-*•]\s/, "")}</li>;
    if (!line.trim()) return <div key={i} className="h-2" />;
    return <p key={i}>{clean}</p>;
  });
}

export function GardenIdeas() {
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<string>();
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(f?: File) {
    if (!f) return;
    try { setImage(await toDataUrl(f)); } catch { setErr("Cette photo n'a pas pu être lue (essayez un JPG)."); setState("error"); }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setAnswer(""); setErr(""); setState("loading");
    try {
      const res = await fetch("/api/garden-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: desc, image }),
      });
      if (!res.ok || !res.body) throw new Error((await res.text()) || "Erreur");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let txt = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        txt += dec.decode(value, { stream: true });
        setAnswer(txt);
      }
      if (!txt.trim()) throw new Error("Pas de réponse pour le moment, réessayez plus tard.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error && x.message.length < 200 ? x.message : "Le service est momentanément indisponible.");
      setState("error");
    }
  }

  const input = "w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring";
  return (
    <section id="idees" className="bg-secondary/40 px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="reveal mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">Idées pour votre jardin</p>
          <h2 className="text-4xl text-primary md:text-5xl">Besoin d'inspiration ?</h2>
          <p className="mt-4 text-muted-foreground">Décrivez votre jardin ou envoyez une photo : recevez en quelques secondes des idées d'aménagement adaptées à notre région.</p>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border bg-card p-6 md:p-8">
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={1500} rows={4}
            placeholder="Ex. : jardin de 200 m² orienté nord, pelouse un peu abîmée, j'aimerais un coin fleuri facile d'entretien…" className={input} />
          <div className="flex flex-wrap items-center gap-3">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
            {image ? (
              <div className="relative">
                <img src={image} alt="Votre jardin" className="h-20 w-28 rounded-lg object-cover" />
                <button type="button" aria-label="Retirer la photo" onClick={() => { setImage(undefined); if (fileRef.current) fileRef.current.value = ""; }}
                  className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground"><X className="h-3 w-3" /></button>
              </div>
            ) : (
              <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-primary">
                <ImagePlus className="h-4 w-4" /> Ajouter une photo
              </button>
            )}
            <button disabled={state === "loading" || (!desc.trim() && !image)}
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-medium text-accent-foreground transition hover:brightness-110 disabled:opacity-60">
              <Sparkles className="h-4 w-4" /> {state === "loading" ? "Je réfléchis…" : "Obtenir des idées"}
            </button>
          </div>
          <p className="text-xs text-muted-foreground">Suggestions générées automatiquement, à titre indicatif. Pour un vrai projet, demandez-moi un devis gratuit.</p>
        </form>
        {(answer || state === "loading" || state === "error") && (
          <div className="mt-6 rounded-2xl border bg-card p-6 leading-relaxed md:p-8">
            {state === "error" ? <p className="text-destructive">{err}</p>
              : answer ? renderMd(answer) : <p className="text-muted-foreground">Analyse de votre jardin en cours…</p>}
            {state === "done" && (
              <button type="button" onClick={() => {
                const msg = `${desc.trim() ? `Mon jardin : ${desc.trim()}\n\n` : ""}Idées obtenues sur le site :\n${answer.replace(/\*\*/g, "").replace(/^#+\s*/gm, "").trim()}`;
                window.dispatchEvent(new CustomEvent("prefill-contact", { detail: msg.slice(0, 2000) }));
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }} className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-primary-foreground">Demander un devis avec ces idées</button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
