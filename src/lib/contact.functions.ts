import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).or(z.literal("")),
  commune: z.string().trim().max(100),
  service: z.string().trim().max(100),
  message: z.string().trim().min(1).max(2000),
});

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    if (!(data instanceof FormData)) throw new Error("Formulaire invalide");
    const fields = schema.parse({
      name: data.get("name") ?? "",
      phone: data.get("phone") ?? "",
      email: data.get("email") ?? "",
      commune: data.get("commune") ?? "",
      service: data.get("service") ?? "",
      message: data.get("message") ?? "",
    });
    const files = data
      .getAll("photos")
      .filter((f): f is File => f instanceof File && f.size > 0)
      .slice(0, MAX_FILES);
    for (const f of files) {
      if (!f.type.startsWith("image/") || f.size > MAX_SIZE) throw new Error("Photo invalide (image, 10 Mo max)");
    }
    return { fields, files };
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const paths: string[] = [];
    for (const f of data.files) {
      const ext = (f.name.split(".").pop() || "jpg").replace(/[^a-z0-9]/gi, "").slice(0, 5);
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabaseAdmin.storage
        .from("contact-photos")
        .upload(path, await f.arrayBuffer(), { contentType: f.type });
      if (!error) paths.push(path);
    }
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      ...data.fields,
      email: data.fields.email || null,
      photo_paths: paths,
    });
    if (error) throw new Error("Envoi impossible, réessayez plus tard.");
    try {
      const f = data.fields;
      await fetch("https://formsubmit.co/ajax/aujardinducoin48@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", Origin: "https://aujardinducoin.lovable.app", Referer: "https://aujardinducoin.lovable.app/" },
        body: JSON.stringify({
          _subject: `Nouvelle demande de devis – ${f.name}`,
          _template: "table",
          _captcha: "false",
          Nom: f.name,
          Téléphone: f.phone,
          "E-mail": f.email || "—",
          Commune: f.commune || "—",
          Service: f.service || "—",
          Message: f.message,
          Photos: paths.length ? `${paths.length} photo(s) dans Cloud → Stockage → contact-photos` : "Aucune",
          ...(f.email ? { _replyto: f.email } : {}),
        }),
      });
    } catch (e) {
      console.error("FormSubmit error", e);
    }
    return { ok: true };
  });
