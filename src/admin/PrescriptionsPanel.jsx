import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { formatDate } from "../lib/format";

export default function PrescriptionsPanel() {
  const { prescriptions, reviewPrescription } = useStore();
  const [notes, setNotes] = useState({});

  return (
    <>
      <h1 className="display">Prescriptions</h1>
      {!prescriptions.length ? <div className="card pad"><p className="muted">Uploaded prescriptions will appear here for pharmacist review.</p></div> : (
        <div className="stack">
          {prescriptions.map((item) => (
            <article className="card pad" key={item.id}>
              <div className="between">
                <div><b>{item.customerName}</b><small className="muted block">{item.email} · {item.id} · {formatDate(item.createdAt)}</small></div>
                <span className={`badge ${item.status === "Approved" ? "badge-ok" : item.status === "Rejected" ? "badge-bad" : "badge-warn"}`}>{item.status}</span>
              </div>
              {item.fileType?.startsWith("image/")
                ? <img className="rx-preview" src={item.dataUrl} alt={`Prescription ${item.fileName}`} />
                : <a className="btn btn-light btn-sm" href={item.dataUrl} download={item.fileName}>Download {item.fileName}</a>}
              {item.note && <p className="muted small">Customer note: {item.note}</p>}
              {item.status === "Pending" ? (
                <div className="row-gap">
                  <div className="field grow"><label htmlFor={`rn-${item.id}`}>Note to customer</label>
                    <input id={`rn-${item.id}`} value={notes[item.id] || ""} onChange={(event) => setNotes({ ...notes, [item.id]: event.target.value })} placeholder="e.g. Verified. Dispensing now." /></div>
                  <button className="btn btn-primary align-end" onClick={() => reviewPrescription(item.id, "Approved", notes[item.id] || "")}>Approve</button>
                  <button className="btn btn-danger align-end" onClick={() => reviewPrescription(item.id, "Rejected", notes[item.id] || "")}>Reject</button>
                </div>
              ) : item.reviewNote && <p className="note">Your note: {item.reviewNote}</p>}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
