import { useAuth0, type User } from "@auth0/auth0-react";

const ROLES_CLAIM = "https://vladify.com/roles";
const ADMIN_ROLE = "Admin";

interface AdminUser extends User {
  [ROLES_CLAIM]?: string[];
}

function hasAdminRole(roles: string[] | undefined) {
  return roles?.includes(ADMIN_ROLE) ?? false;
}

export function useIsAdmin() {
  const { user } = useAuth0<AdminUser>();

  return hasAdminRole(user?.[ROLES_CLAIM]);
}
