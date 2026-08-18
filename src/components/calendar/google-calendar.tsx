import { Button } from "@/components/ui/button";
import { CalendarDays } from "lucide-react";

interface GoogleCalendarToggleProps {
  showGoogleCalendarEvents: boolean;
  onToggle: () => void;
}

export const GoogleCalendarToggle = ({
  showGoogleCalendarEvents,
  onToggle,
}: GoogleCalendarToggleProps) => {
  return (
    <div className="flex justify-end items-center mt-4">
      <Button variant="outline" onClick={onToggle}>
        <CalendarDays className="mr-2 size-4" />
        {showGoogleCalendarEvents
          ? "Hide Google Calendar Events"
          : "Show Google Calendar Events"}
      </Button>
    </div>
  );
};
