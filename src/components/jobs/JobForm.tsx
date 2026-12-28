"use client";
import { useState } from "react";
import { saveJob } from "@/actions/jobs";
import ActionForm from "@/components/forms/ActionForm";
import Field, { Options } from "@/components/forms/Field";
import { JOB_STATUSES, LEAD_SOURCES, SERVICE_TYPES, type Job } from "@/types";

type Option = { id: string; name: string };
type Props = {
  customers: Option[];
  technicians: Option[];
  /** Units that can go on this job. Names only: this form is used by data entry, so no prices. */
  units: (Option & { model: string })[];
  values: Partial<Job>;
  appointmentId?: string;
};

export default function JobForm({ customers, technicians, units, values, appointmentId }: Props) {
  const [parts, setParts] = useState((values.parts ?? []).map((p) => p.equipmentId));
  const models = Array.from(new Set(units.map((u) => u.model)));
  // A new job (not from an appointment) can add its customer here instead of on the Customers page first.
  const canAddCustomer = !values.id && !appointmentId;
  const [newCustomer, setNewCustomer] = useState(canAddCustomer && customers.length === 0);

  return (
    <ActionForm
      action={saveJob}
      submit={values.id ? "Save changes" : "Save job"}
      hidden={{ id: values.id ?? "", appointmentId: appointmentId ?? "", customerMode: newCustomer ? "new" : "existing", parts: JSON.stringify(parts.map((equipmentId) => ({ equipmentId }))) }}
    >
      {canAddCustomer && (
        <div className="cust-switch wide" role="group" aria-label="Customer">
          <button type="button" className={`cust-pill${newCustomer ? "" : " on"}`} aria-pressed={!newCustomer} onClick={() => setNewCustomer(false)}>Existing customer</button>
          <button type="button" className={`cust-pill${newCustomer ? " on" : ""}`} aria-pressed={newCustomer} onClick={() => setNewCustomer(true)}>New customer</button>
        </div>
      )}
      {newCustomer ? (
        <fieldset className="new-customer wide pop-in">
          <legend>New customer <small>saved together with the job</small></legend>
          <Field label="Name" wide><input name="newCustomer.name" required maxLength={200} autoComplete="off" autoFocus /></Field>
          <Field label="Ph"><input name="newCustomer.phone" type="tel" maxLength={40} /></Field>
          <Field label="Email ID"><input name="newCustomer.email" type="email" /></Field>
          <Field label="Address" wide><input name="newCustomer.address" maxLength={300} /></Field>
          <Field label="Sale date"><input name="newCustomer.saleDate" type="date" /></Field>
          <Field label="Installation date"><input name="newCustomer.installationDate" type="date" /></Field>
          <Field label="Lead Source" hint="Pick one or type your own">
            <input name="newCustomer.leadSource" list="job-lead-sources" maxLength={100} autoComplete="off" />
            <datalist id="job-lead-sources">{LEAD_SOURCES.map((s) => <option key={s} value={s} />)}</datalist>
          </Field>
          <Field label="Description"><input name="newCustomer.description" maxLength={2000} placeholder="e.g. Heat pump and thermostat" /></Field>
        </fieldset>
      ) : (
        <Field label="Customer">
          <select name="customerId" required defaultValue={values.customerId ?? ""}>
            <option value="" disabled>Choose a customer</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
      )}
      <Field label="Technician">
        <select name="technicianId" required defaultValue={values.technicianId ?? ""}>
          <option value="" disabled>Choose a technician</option>
          {technicians.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </Field>
      <Field label="Service provided"><input name="service" required maxLength={200} placeholder="e.g. Furnace repair" defaultValue={values.service} /></Field>
      <Field label="Service type"><select name="type" defaultValue={values.type}><Options values={SERVICE_TYPES} /></select></Field>
      <Field label="Date"><input name="date" type="date" required defaultValue={values.date} /></Field>
      <Field label="Status"><select name="status" defaultValue={values.status}><Options values={JOB_STATUSES} /></select></Field>
      <Field label="Service charge ($)" hint="Labour only, without equipment"><input name="charge" type="number" min="0" step="0.01" required defaultValue={values.charge} /></Field>

      <fieldset className="lines wide">
        <legend>Equipment from inventory</legend>
        {parts.map((id, i) => (
          <div className="line parts pop-in" key={i}>
            <select aria-label="Unit" required value={id} onChange={(e) => setParts(parts.map((p, n) => (n === i ? e.target.value : p)))}>
              <option value="" disabled>Choose a unit (model · serial #)</option>
              {models.map((m) => (
                <optgroup key={m} label={m}>
                  {units.filter((u) => u.model === m).map((u) => <option key={u.id} value={u.id} disabled={u.id !== id && parts.includes(u.id)}>{u.name}</option>)}
                </optgroup>
              ))}
            </select>
            <button type="button" className="btn sm ghost" onClick={() => setParts(parts.filter((_, n) => n !== i))}>Remove</button>
          </div>
        ))}
        <button type="button" className="btn sm ghost" disabled={parts.length >= units.length} onClick={() => setParts([...parts, ""])}>+ Add unit</button>
        <small>{units.length ? "The unit leaves stock when the invoice is generated." : "No units in stock right now."}</small>
      </fieldset>
      <Field label="Notes (optional)" wide><textarea name="notes" rows={3} maxLength={2000} defaultValue={values.notes} /></Field>
    </ActionForm>
  );
}
