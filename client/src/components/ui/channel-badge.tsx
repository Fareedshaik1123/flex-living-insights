import { cn } from "@/lib/utils";

interface ChannelBadgeProps {
  channel: string;
  className?: string;
}

const channelConfig: Record<string, { label: string; className: string }> = {
  airbnb: { label: "Airbnb", className: "channel-airbnb" },
  booking: { label: "Booking.com", className: "channel-booking" },
  vrbo: { label: "VRBO", className: "channel-vrbo" },
  direct: { label: "Direct", className: "channel-direct" },
  google: { label: "Google", className: "channel-google" },
};

export function ChannelBadge({ channel, className }: ChannelBadgeProps) {
  const config = channelConfig[channel.toLowerCase()] || {
    label: channel,
    className: "bg-muted text-muted-foreground",
  };

  return (
    <span className={cn("channel-badge", config.className, className)}>
      {config.label}
    </span>
  );
}
