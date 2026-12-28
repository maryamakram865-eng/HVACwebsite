import type { Permission } from "@/lib/permissions";

/** `hidden: true` keeps a tab out of the menu; its page and code still work. Remove it to show the tab again. */
export const nav: { label: string; href: string; needs: Permission; hidden?: boolean }[] = [
  { label: "Overview", href: "/", needs: "records" },
  { label: "Customers", href: "/customers", needs: "records" },
  { label: "Jobs", href: "/jobs", needs: "records" },
  { label: "Appointments", href: "/appointments", needs: "records" },
  { label: "Inventory", href: "/inventory", needs: "records" },
  { label: "Invoices & billing", href: "/invoices", needs: "finance" },
  { label: "Expenses", href: "/expenses", needs: "finance", hidden: true },
  { label: "Equipment profit", href: "/profit", needs: "finance" },
  { label: "Technicians", href: "/technicians", needs: "manage", hidden: true },
  { label: "Users", href: "/users", needs: "manage", hidden: true },
];

/** Notification bell in the top bar. Set to true to show it again. */
export const showNotifications: boolean = false;
