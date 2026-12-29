import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bot,
  ChevronDown,
  CreditCard,
  History,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Sparkles,
  Unplug,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useAuth } from "@/features/authentication/hooks/useAuth.js";

const menuItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My Agent", to: "/agents", icon: Bot },
  { label: "Create Agent", to: "/agents/create", icon: PlusCircle },
  { label: "History", to: "/history", icon: History },
  { label: "Integration", to: "/integrations", icon: Unplug },
  { label: "Pricing", to: "/pricing", icon: CreditCard },
];

const WelcomeNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initial = user?.name?.charAt(0)?.toUpperCase() || "U";
  const firstName = user?.name?.trim()?.split(" ")[0] || "Account";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto h-14 sm:h-16 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <Link to="/welcome" className="flex items-center gap-2 min-w-0 shrink">
          <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm shrink-0">
            <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm sm:text-lg font-semibold tracking-tight truncate">
              AutomateAi
            </span>
            <span className="hidden md:inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground shrink-0">
              MCP Ready
            </span>
          </div>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Responsive Create Agent Button */}
          <Link
            to="/agents/create"
            aria-label="Create Agent"
            title="Create Agent"
            className={`${buttonVariants({ variant: "outline", size: "sm" })} h-8 w-8 p-0 sm:h-9 sm:w-auto sm:px-3 gap-1.5`}
          >
            <PlusCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">
              Create Agent
            </span>
          </Link>

          <ThemeToggle />

          {/* User Dropdown Menu (Base UI - no asChild) */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={`${buttonVariants({ variant: "outline", size: "sm" })} h-8 sm:h-9 gap-1.5 sm:gap-2 pl-1 pr-1.5 sm:pl-1.5 sm:pr-2.5 rounded-full cursor-pointer`}
            >
              <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold shrink-0">
                {initial}
              </div>
              <span className="hidden sm:inline max-w-[100px] truncate text-sm font-medium">
                {firstName}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" sideOffset={8} className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none truncate">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground truncate">
                      {user?.email || ""}
                    </p>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem
                      key={item.to}
                      onClick={() => navigate(item.to)}
                      className="cursor-pointer gap-2.5"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span>{item.label}</span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={logout}
                className="cursor-pointer gap-2.5 text-destructive focus:text-destructive focus:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default WelcomeNavbar;