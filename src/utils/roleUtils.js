export const hasRole = (user, role) => {
  if (!user) return false;
  return (
    String(user.role || "").toLowerCase() === String(role || "").toLowerCase()
  );
};

export const isImporter = (user) => hasRole(user, "importer");
export const isExporter = (user) => hasRole(user, "exporter");

export default { hasRole, isImporter, isExporter };
