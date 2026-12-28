"use server";
import { run } from "@/server/action";
import { createCustomer, deleteCustomer, importCustomers, updateCustomer } from "@/server/data/customers";
import { customerFields, readImport, text } from "@/server/form";
import { importReport, parseCustomers } from "@/server/import";
import type { FormState } from "@/types";

export async function saveCustomer(_: FormState, fd: FormData): Promise<FormState> {
  return run("records", async () => {
    const id = text(fd, "id", "ID", { required: false });
    const input = customerFields(fd);
    const customer = id ? await updateCustomer(id, input) : await createCustomer(input);
    return `/customers?id=${customer.id}`;
  });
}

export async function removeCustomer(_: FormState, fd: FormData): Promise<FormState> {
  return run("records", async () => {
    await deleteCustomer(text(fd, "id", "Customer"));
    return "/customers";
  });
}

export async function importCustomerRows(_: FormState, fd: FormData): Promise<FormState> {
  return run("records", async () => {
    const { rows, problems } = parseCustomers(await readImport(fd));
    const { added, duplicates } = await importCustomers(rows);
    return { notice: importReport(added, duplicates, "customer", problems) };
  });
}
