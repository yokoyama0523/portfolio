import { adminPage } from "../../content/admin";
import type { ClinicData, Reservation } from "../../store/clinic";
import { SidePanel } from "../common/SidePanel";
import type { AdminScreen } from "../useAdminScreen";
import { ReservationDetail } from "./ReservationDetail";
import { ReservationForm } from "./ReservationForm";

type Props = {
  data: ClinicData & { reservations: Reservation[] };
  screen: AdminScreen;
};

export function ReservationSheet({ data, screen }: Props) {
  const { sheet } = screen;
  const reservation =
    sheet?.kind === "reservation" ? data.reservations.find((r) => r.id === sheet.id) : undefined;
  const title = reservation ? reservation.name : adminPage.drawer.newTitle;
  return (
    <SidePanel
      open={Boolean(reservation || sheet?.kind === "new")}
      title={title}
      description={reservation ? reservation.id : undefined}
      onClose={screen.closeSheet}
    >
      {reservation && (
        <ReservationDetail
          key={reservation.id + reservation.status}
          reservation={reservation}
          data={data}
        />
      )}
      {sheet?.kind === "new" && (
        <ReservationForm
          key={`${sheet.slot.date}${sheet.slot.time}${sheet.slot.chair}`}
          slot={sheet.slot}
          data={data}
          onDone={screen.openReservation}
        />
      )}
    </SidePanel>
  );
}
