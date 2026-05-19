export const VALID_ROLES = ["importer", "exporter", "both"];

export const ROLE_OPTIONS = [
  {
    value: "importer",
    label: "Importer",
    description: "Buy and import products",
  },
  {
    value: "exporter",
    label: "Exporter",
    description: "List and manage products",
  },
  {
    value: "both",
    label: "Both",
    description: "Use importer and exporter features",
  },
];

export const normalizeRole = (role) => {
  if (typeof role !== "string") return null;

  const normalized = role.trim().toLowerCase();
  return VALID_ROLES.includes(normalized) ? normalized : null;
};

export const isValidRole = (role) => normalizeRole(role) !== null;

export const hasRole = (user, role) => {
  const userRole = normalizeRole(user?.role);
  const requiredRole = normalizeRole(role);

  if (!userRole || !requiredRole) return false;

  if (userRole === "both") {
    return requiredRole === "importer" || requiredRole === "exporter";
  }

  if (requiredRole === "both") {
    return userRole === "both";
  }

  return userRole === requiredRole;
};

export const isImporter = (user) => hasRole(user, "importer");
export const isExporter = (user) => hasRole(user, "exporter");

export const getRoleLabel = (role) => {
  const normalized = normalizeRole(role);

  if (!normalized) return "Not set";

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
};

export const canAccessAnyRole = (user, allowedRoles = []) =>
  allowedRoles.some((role) => hasRole(user, role));

export default {
  VALID_ROLES,
  ROLE_OPTIONS,
  normalizeRole,
  isValidRole,
  hasRole,
  isImporter,
  isExporter,
  getRoleLabel,
  canAccessAnyRole,
};
