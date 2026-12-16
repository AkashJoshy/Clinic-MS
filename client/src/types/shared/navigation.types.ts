import type { Role, RouteRoleProps, Tokens } from "../auth/auth.types";

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  onClick?: () => { logout: keyof Tokens; path: string };
}

export interface SideBarContentProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isDark: boolean;
}

export interface NavSectionProps {
  title: string;
  items: NavItem[];
  collapsed: boolean;
  setCollapsed?: React.Dispatch<React.SetStateAction<boolean>>;
  role: RouteRoleProps;
}

export interface RenderNavItemProps {
  item: NavItem;
  collapsed: boolean;
  role: RouteRoleProps;
}

export interface AuthBackButtonProps {
  role: Role;
  className?: string;
}
