import { useState } from "react";
import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";
import { useStore } from "../context/StoreContext";
import { formatDate } from "../lib/format";

const MAX_BYTES = 1.5 * 1024 * 1024;

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Prescriptions() {
  const { user, prescriptions, submitPrescription } = useStore();
  const [file, setFile] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const mine = prescriptions.filter((item) => item.email === user.email);

  async function submit(event) {
    event.preventDefault();
    if (!file) return setError("Choose a photo or PDF of your prescription.");
    if (file.size > MAX_BYTES) return setError("File is too large. Please upload a file under 1.5 MB.");
    setError("");
    submitPrescription({ fileName: file.name, fileType: file.type, dataUrl: await readAsDataUrl(file), note: note.trim() });
    setFile(null); setNote(""); event.target.reset();
  }

  return (
    <main className="container page">
      <PageHeader eyebrow="PHARMACIST VERIFIED" title="Upload prescription" subtitle="A licensed pharmacist reviews every prescription before medicines are dispensed." />
      <div className="split">
        <section className="stack">
          {!mine.length ? <EmptyState icon="bi-file-earmark-medical" title="No prescriptions yet" text="Upload one using the form and track its review status here." /> : mine.map((item) => (
            <article className="card pad" key={item.id}>
              <div className="between">
                <div><b>{item.fileName}</b><small className="muted block">{item.id} · {formatDate(item.createdAt)}</small></div>
                <span className={`badge ${item.status === "Approved" ? "badge-ok" : item.status === "Rejected" ? "badge-bad" : "badge-warn"}`}>{item.status}</span>
              </div>
              {item.note && <p className="muted small">Your note: {item.note}</p>}
              {item.reviewNote && <p className="note">Pharmacist: {item.reviewNote}</p>}
            </article>
          ))}
        </section>
        <form className="card pad" onSubmit={submit}>
          <h3 className="display">New upload</h3>
          <div className="field"><label htmlFor="rx-file">Prescription (photo or PDF)</label><input id="rx-file" type="file" accept="image/*,application/pdf" onChange={(event) => setFile(event.target.files[0] || null)} /></div>
          <div className="field"><label htmlFor="rx-note">Note for the pharmacist (optional)</label><textarea id="rx-note" rows="3" value={note} onChange={(event) => setNote(event.target.value)} /></div>
          {error && <p className="alert" role="alert">{error}</p>}
          <button className="btn btn-primary btn-block">Submit for review</button>
          <p className="muted small">Demo only: files stay in this browser. Do not upload real medical records.</p>
        </form>
      </div>
    </main>
  );
}
