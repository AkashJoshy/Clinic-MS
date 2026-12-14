import React, { useRef, useState } from "react";
import {
  Camera,
  Eye,
  Loader2,
  Star,
  BadgeCheck,
  Clock3,
  ShieldAlert,
  ShieldX,
  X,
} from "lucide-react";
import { getContrastTextColor } from "@/helpers/color-palette.helper";
import type { Doctor, DoctorInfo } from "@/types/doctor/doctor.types";
import { useAuthStore } from "@/store";
import { useForm } from "react-hook-form";
import type { UpdatePersonalProfilePictureForm } from "@/schemas/patient/patient.schema";
import { updatePersonalProfilePictureSchema } from "@/schemas/patient/personal-details.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutate } from "@/hooks/use-mutate.hook";
import { updateDoctorProfilePicture } from "@/services/doctor.service";
import toast from "react-hot-toast";
import DoctorAvatarCardSkeleton from "../../skeletons/doctor-avatar-card.skeleton";
import type { ThemeProps } from "@/types/shared/common.types";

const statusStyles: Record<
  Doctor["status"],
  { icon: React.ReactNode; label: string; className: string }
> = {
  APPROVED: {
    icon: <BadgeCheck size={13} />,
    label: "Approved",
    className: "bg-emerald-500/10 text-emerald-400",
  },
  PENDING: {
    icon: <Clock3 size={13} />,
    label: "Pending review",
    className: "bg-amber-500/10 text-amber-400",
  },
  REJECTED: {
    icon: <ShieldX size={13} />,
    label: "Rejected",
    className: "bg-rose-500/10 text-rose-400",
  },
  SUSPENDED: {
    icon: <ShieldAlert size={13} />,
    label: "Suspended",
    className: "bg-rose-500/10 text-rose-400",
  },
};

const DoctorAvatarCard: React.FC<ThemeProps> = ({ isDark }) => {
  const doctorProfile = useAuthStore((state) => state.doctor);
  const updateDoctor = useAuthStore((state) => state.updateDoctor);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<UpdatePersonalProfilePictureForm>({
    resolver: zodResolver(updatePersonalProfilePictureSchema),
    mode: "onChange",
  });

  const { mutate, isPending } = useMutate(updateDoctorProfilePicture, {
    onSuccess(data) {
      if (data?.data) {
        if (!doctorProfile) return;

        if (
          doctorProfile.doctor.id === data.data.ownerId ||
          data.data.pictureUrl
        ) {
          const updatedDoctorDetails: DoctorInfo = {
            ...doctorProfile,
            doctor: {
              ...doctorProfile?.doctor,
              profilePicture: {
                url: data.data.pictureUrl,
              },
            },
          };

          updateDoctor(updatedDoctorDetails);
        } else {
          toast.error("Unauthorized updation");
        }
      }
    },
  });

  if (!doctorProfile) {
    return <DoctorAvatarCardSkeleton />;
  }

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const status =
    statusStyles[doctorProfile?.doctor?.status] ?? statusStyles.PENDING;

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue("profilePicture", file, {
      shouldValidate: true,
    });

    const valid = await trigger("profilePicture");

    if (!valid) return;

    setPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("doctorId", doctorProfile?.doctor?.id!);
    formData.append("profilePicture", file);

    mutate(formData);
  };

  const avatarSrc =
    preview ||
    doctorProfile.doctor?.profilePicture?.url ||
    "/default-doctor.png";

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-shadow duration-200 ${
        isDark
          ? "border-white/10 bg-[#0d1a27] shadow-lg shadow-black/20"
          : "border-slate-200/80 bg-white shadow-lg shadow-slate-200/60"
      }`}
    >
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div
        className="relative h-24 w-full"
        style={{
          background: `linear-gradient(135deg, ${primaryColor} 0%, color-mix(in srgb, ${primaryColor} 65%, #0f172a) 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_60%)]" />
      </div>

      <div className="flex flex-col items-center px-6 pb-6 text-center">
        <div className="relative -mt-14 mb-4">
          <div
            role="button"
            tabIndex={0}
            aria-label="View profile photo"
            onClick={() => setIsPreviewOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsPreviewOpen(true);
              }
            }}
            className={`group relative h-28 w-28 cursor-pointer overflow-hidden rounded-full border-4 shadow-lg ring-1 ${
              isDark
                ? "border-[#0d1a27] bg-[#101f2e] ring-white/10"
                : "border-white bg-slate-100 ring-slate-200/80"
            }`}
          >
            <img
              src={avatarSrc}
              alt={doctorProfile.doctor?.displayName}
              className="h-full w-full object-cover"
            />
            {isPending ? (
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
                <Loader2 className="h-7 w-7 animate-spin text-white" />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Eye className="h-7 w-7 text-white" />
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={isPending}
            aria-label="Change profile photo"
            onClick={handleAvatarClick}
            className={`absolute right-1 bottom-0 cursor-pointer rounded-full border-2 p-2 shadow-md transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
              isDark ? "border-[#0d1a27]" : "border-white"
            }`}
            style={{
              backgroundColor: primaryColor,
              color: getContrastTextColor(primaryColor),
            }}
          >
            <Camera className="h-3.5 w-3.5" />
          </button>
        </div>

        {errors.profilePicture && (
          <p className="mb-2 text-xs font-medium text-red-500">
            {String(errors.profilePicture.message)}
          </p>
        )}

        <h2
          className={`text-xl font-bold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Dr. {doctorProfile?.doctor.displayName}
        </h2>

        <p
          className={`mt-0.5 text-sm font-medium ${
            isDark ? "text-[#8b9ab0]" : "text-slate-500"
          }`}
        >
          {doctorProfile.doctor?.specialization}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
          >
            {status.icon}
            {status.label}
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              isDark
                ? "bg-white/5 text-[#8b9ab0]"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <Star size={12} className="fill-amber-400 text-amber-400" />
            {doctorProfile.doctor?.averageRating.toFixed(1)} (
            {doctorProfile.doctor?.totalReviews})
          </span>
        </div>

        <div
          className={`my-5 w-full border-t ${
            isDark ? "border-white/10" : "border-slate-200"
          }`}
        />

        <div className="grid w-full grid-cols-2 gap-3 text-left">
          <div
            className={`rounded-xl border p-3 ${
              isDark
                ? "border-white/8 bg-[#101f2e]"
                : "border-slate-200/80 bg-slate-50/70"
            }`}
          >
            <p
              className={`text-xs font-medium ${
                isDark ? "text-[#8b9ab0]" : "text-slate-500"
              }`}
            >
              Doctor code
            </p>
            <p
              className={`mt-0.5 truncate text-sm font-semibold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {doctorProfile.doctor?.doctorCode}
            </p>
          </div>

          <div
            className={`rounded-xl border p-3 ${
              isDark
                ? "border-white/8 bg-[#101f2e]"
                : "border-slate-200/80 bg-slate-50/70"
            }`}
          >
            <p
              className={`text-xs font-medium ${
                isDark ? "text-[#8b9ab0]" : "text-slate-500"
              }`}
            >
              Qualification
            </p>
            <p
              className={`mt-0.5 truncate text-sm font-semibold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {doctorProfile.doctor?.qualification}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={handleAvatarClick}
          className="mt-5 w-full cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          style={{
            backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
            color: primaryColor,
          }}
        >
          {isPending ? "Updating..." : "Change photo"}
        </button>
      </div>

      {isPreviewOpen && avatarSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo preview"
          onClick={() => setIsPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-md overflow-hidden rounded-2xl border p-2 shadow-2xl ${
              isDark
                ? "border-white/10 bg-[#0d1a27]"
                : "border-slate-200 bg-white"
            }`}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setIsPreviewOpen(false)}
              className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={avatarSrc}
              alt={doctorProfile.doctor?.displayName || "Profile"}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorAvatarCard;
