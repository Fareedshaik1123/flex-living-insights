import { RefreshCw, LayoutDashboard, Search, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerClose,
  DrawerFooter,
  DrawerTitle,
} from "@/components/ui/drawer";

type Props = {
  onSync?: () => void;
  isSyncing?: boolean;
  lastSynced?: Date | undefined;
};

export default function TopNav({ onSync, isSyncing, lastSynced }: Props) {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-primary text-primary-foreground h-16 md:h-20 md:pl-64">
      <div className="container mx-auto px-4 h-full flex flex-col md:flex-row items-center md:justify-between gap-3">
        {/* Mobile drawer trigger (hamburger) */}
        <div className="md:hidden">
          <Drawer>
            <DrawerTrigger asChild>
              <button aria-label="Open menu" className="p-2 rounded-md bg-muted/10">
                <Menu className="h-5 w-5 text-primary-foreground/90" />
              </button>
            </DrawerTrigger>

            <DrawerContent>
              <DrawerHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <LayoutDashboard className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <DrawerTitle>Flex Living Reviews</DrawerTitle>
                      <div className="text-sm text-muted-foreground">Property performance & feedback</div>
                    </div>
                  </div>
                  <DrawerClose asChild>
                    <button className="p-2 rounded-md bg-muted/10">
                      <X className="h-5 w-5" />
                    </button>
                  </DrawerClose>
                </div>
              </DrawerHeader>

              <nav className="px-4 py-2 space-y-2">
                <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted/10">Manager Dashboard</Link>
                <Link to="/reviews" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted/10">Reviews</Link>
                <Link to="/google-insights" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted/10">Google Insights</Link>
              </nav>

              <DrawerFooter>
                <div className="px-4">
                  <Button size="sm" className="w-full bg-accent text-accent-foreground">Sync Reviews</Button>
                </div>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto flex-shrink-0">
          <div className="p-2 rounded-lg bg-accent/20">
            <LayoutDashboard className="h-6 w-6 text-accent" />
          </div>
        </div>

        <div className="w-full md:flex-1 flex justify-center px-0 md:px-4">
          {/* Small screens: compact search icon */}
          <div className="flex items-center md:hidden">
            <button aria-label="Open search" className="p-2 rounded-md bg-muted/10">
              <Search className="h-5 w-5 text-primary-foreground/90" />
            </button>
          </div>

          {/* Medium+ screens: full search input */}
          <form className="hidden md:block w-full max-w-md lg:max-w-lg">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
              <input
                aria-label="Search properties or guests"
                className="w-full min-w-0 pl-10 pr-4 py-2 rounded-md bg-muted/10 border border-transparent focus:ring-2 focus:ring-accent focus:border-accent"
                placeholder="Search properties, guests or reviews..."
              />
            </div>
          </form>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end flex-shrink-0">
          <Button onClick={onSync} disabled={isSyncing} size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? "animate-spin" : ""}`} />
            {isSyncing ? "Syncing..." : "Sync Reviews"}
          </Button>
          <button className="h-9 w-9 rounded-full bg-muted/10 flex items-center justify-center">
            <User className="h-4 w-4 text-primary-foreground/90" />
          </button>
        </div>
      </div>
    </header>
  );
}
