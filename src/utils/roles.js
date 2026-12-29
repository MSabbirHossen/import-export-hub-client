export const ROLE_OPTIONS = [
  { value: "importer", label: "Import", description: "Request products from exporters" },
  { value: "exporter", label: "Export", description: "List products and handle orders" },
  { value: "both", label: "Both", description: "Import and export from one account" },
];

const can = (user, role) => user?.role === role || user?.role === "both";

export const isImporter = (user) => can(user, "importer");
export const isExporter = (user) => can(user, "exporter");
export const hasAnyRole = (user, roles) => roles.some((role) => can(user, role));
