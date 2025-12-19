import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Property {
  id: string;
  name: string;
}

interface FilterBarProps {
  properties: Property[];
  selectedProperty: string;
  selectedChannel: string;
  selectedRating: string;
  selectedApproval: string;
  onPropertyChange: (value: string) => void;
  onChannelChange: (value: string) => void;
  onRatingChange: (value: string) => void;
  onApprovalChange: (value: string) => void;
  onClearFilters: () => void;
}

export function FilterBar({
  properties,
  selectedProperty,
  selectedChannel,
  selectedRating,
  selectedApproval,
  onPropertyChange,
  onChannelChange,
  onRatingChange,
  onApprovalChange,
  onClearFilters,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedProperty !== "all" ||
    selectedChannel !== "all" ||
    selectedRating !== "all" ||
    selectedApproval !== "all";

  return (
    <div className="stat-card">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
        <h3 className="font-medium">Filters</h3>
      </div>
      <div className="flex flex-wrap gap-3">
        <Select value={selectedProperty} onValueChange={onPropertyChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Properties" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Properties</SelectItem>
            {properties.map((property) => (
              <SelectItem key={property.id} value={property.id}>
                {property.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedChannel} onValueChange={onChannelChange}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="All Channels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Channels</SelectItem>
            <SelectItem value="airbnb">Airbnb</SelectItem>
            <SelectItem value="booking">Booking.com</SelectItem>
            <SelectItem value="vrbo">VRBO</SelectItem>
            <SelectItem value="direct">Direct</SelectItem>
            <SelectItem value="google">Google</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedRating} onValueChange={onRatingChange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="All Ratings" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Ratings</SelectItem>
            <SelectItem value="5">5 Stars</SelectItem>
            <SelectItem value="4">4+ Stars</SelectItem>
            <SelectItem value="3">3+ Stars</SelectItem>
            <SelectItem value="2">2+ Stars</SelectItem>
            <SelectItem value="1">1+ Stars</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedApproval} onValueChange={onApprovalChange}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
