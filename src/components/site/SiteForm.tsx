import { FormEvent, ReactNode, useState } from "react";
import { formEndpoint } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Formulaire générique (Contact / Devis). Les champs sont repris du site d'origine.
 * L'envoi se fait vers `formEndpoint` (voir src/data/site.ts).
 */
const SiteForm = ({ name, submitLabel, children, className }: { name: string; submitLabel: string; children: ReactNode; className?: string }) => {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.append("formulaire", name);
    if (!formEndpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className={className}>
      {children}
      <p className="mt-6">
        <button type="submit" className="btn w-full !bg-primary" disabled={status === "sending"}>
          {submitLabel}
        </button>
      </p>
      <div className="text-sm mt-2">
        <span className="text-red-600">*</span> Champs requis
      </div>
      <div role="status" aria-live="polite" className="mt-4">
        {status === "sent" && <p className="text-accent font-medium">Votre message a bien été envoyé.</p>}
        {status === "error" && (
          <p className="text-red-600 font-medium">
            Le message n'a pas pu être envoyé. Merci de nous appeler au +32 25 80 13 30.
          </p>
        )}
      </div>
    </form>
  );
};

export const Field = ({ id, label, type = "text", required = false }: { id: string; label: string; type?: string; required?: boolean }) => (
  <p className="my-4">
    <label htmlFor={id} className="block mb-1">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    <input id={id} name={id} type={type} required={required} className="w-full border border-input rounded bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
  </p>
);

export const MessageField = ({ id = "demande", label = "Votre demande concerne" }: { id?: string; label?: string }) => (
  <p className="my-4">
    <label htmlFor={id} className="block mb-1">
      {label} <span className="text-red-600">*</span>
    </label>
    <textarea id={id} name={id} required rows={6} className="w-full border border-input rounded bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring" />
  </p>
);

/** Champs d'identité communs aux formulaires Contact et Devis (mêmes champs que l'original) */
export const IdentityFields = () => (
  <>
    <Field id="nom" label="Nom" required />
    <Field id="prenom" label="Prénom" />
    <Field id="telephone" label="Téléphone" type="tel" required />
    <Field id="email" label="Adresse e-mail" type="email" required />
    <Field id="adresse" label="Adresse" />
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="code_postal" label="Code postal" />
      <Field id="ville" label="Ville" />
    </div>
  </>
);

export default SiteForm;
