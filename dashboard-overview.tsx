import { TrainingCalendar } from "@/components/calendar/training-calendar";
import { PageShell } from "@/components/ui/page-shell";

export default function CalendarPage() {
  return (
    <PageShell title="Calendar" description="See planned workouts, rest days, meals, completed sessions, and missed workouts.">
      <TrainingCalendar />
    </PageShell>
  );
}
