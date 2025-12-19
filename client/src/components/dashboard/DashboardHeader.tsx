import { RefreshCw, LayoutDashboard, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface DashboardHeaderProps {
  onSync: () => void;
  isSyncing: boolean;
  lastSynced?: Date;
}

export function DashboardHeader({
  onSync,
  isSyncing,
  lastSynced,
}: DashboardHeaderProps) {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/20">
              <LayoutDashboard className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display">
                Flex Living Reviews
              </h1>
              <p className="text-sm text-primary-foreground/70">
                Property performance & guest feedback dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/property/101">
              <Button
                variant="outline"
                size="sm"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Public Page
              </Button>
            </Link>
            <Button
              onClick={onSync}
              disabled={isSyncing}
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${isSyncing ? "animate-spin" : ""}`}
              />
              {isSyncing ? "Syncing..." : "Sync Reviews"}
            </Button>
          </div>
        </div>
        {lastSynced && (
          <p className="text-xs text-primary-foreground/50 mt-2">
            Last synced: {lastSynced.toLocaleString()}
          </p>
        )}
      </div>
    </header>
  );
}
