import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { AppointmentCancelDialogProps } from "@/types/patient/appointment/patient-appointment.types";

const AppointmentCancelDialog = ({
  open,
  onOpenChange,
  appointmentNumber,
  onConfirmCancel,
}: AppointmentCancelDialogProps) => {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    onConfirmCancel(reason.trim());
    setReason("");
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <AlertDialogTitle className="text-base">
                Cancel Appointment
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs">
                Are you sure you want to cancel booking #{appointmentNumber}?
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="cancel-reason" className="text-xs text-gray-700">
            Cancellation Reason (optional)
          </Label>
          <textarea
            id="cancel-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Let us know why you are cancelling..."
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 resize-none"
          />
        </div>

        <AlertDialogFooter className="gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            Keep Appointment
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleConfirm}
            className="bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
          >
            Confirm Cancellation
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AppointmentCancelDialog;
