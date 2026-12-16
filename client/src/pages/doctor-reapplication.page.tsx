import { useSearchParams } from "react-router-dom";
import {
  FileText,
  CheckCircle2,
  Image,
  Upload,
  ClipboardList,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import FormFields from "@/components/shared/form-fields.shared";
import DoctorPublicHeader from "@/components/layout/doctor-public-header.layout";
import PublicHeader from "@/components/layout/public-header.layout";
import { usePlatformConfig } from "@/hooks/use-platform-config.hook";

import type { DoctorRegisterStep1FormData } from "@/schemas/doctor/doctor.schema";
import { useDoctorReapplication } from "@/hooks/use-doctor-reapplication.hook";

export default function DoctorReapplication() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { websiteName, primaryColor } = usePlatformConfig();

  const {
    doctorReapplicationDetails,
    status,
    errorMessage,
    register,
    control,
    setValue,
    errors,
    handleSubmit,
    onSubmit,
    isPending,
    handleFileChange,
    updatedInputFields,
    visibleFileFields,
    totalToUpdate,
  } = useDoctorReapplication(token);

  const renderFileField = ({
    name,
    label,
    description,
    accept,
    value,
  }: (typeof visibleFileFields)[number]) => {
    const error = errors[name];
    const isSelected = Boolean(value?.name);

    return (
      <div key={name} className="space-y-2">
        <label
          htmlFor={name}
          className={`group flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
            isSelected
              ? "border-primary-200 bg-primary-50/40"
              : "border-gray-200 bg-white hover:border-primary-200 hover:bg-gray-50"
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
              isSelected
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-500 group-hover:bg-primary-100 group-hover:text-primary-600"
            }`}
          >
            {isSelected ? (
              <CheckCircle2 size={20} />
            ) : name === "doctorProfilePicture" ? (
              <Image size={20} />
            ) : (
              <FileText size={20} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-gray-800">{label}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500">
              {value?.name ?? description}
            </p>
          </div>

          <span
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              isSelected
                ? "text-primary-700"
                : "bg-gray-100 text-gray-600 group-hover:bg-primary-100 group-hover:text-primary-700"
            }`}
          >
            {!isSelected && <Upload size={14} />}
            {isSelected ? "Change" : "Upload"}
          </span>

          <input
            id={name}
            type="file"
            className="hidden"
            accept={accept}
            onChange={handleFileChange(name)}
          />
        </label>

        {error && (
          <p className="flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle size={13} className="shrink-0" />
            {error.message?.toString()}
          </p>
        )}
      </div>
    );
  };

  if (status === "error" && !doctorReapplicationDetails) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <div className="flex flex-1 items-center justify-center px-4 py-10">
          <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>

            <h2 className="text-base font-semibold text-gray-900">
              Unable to load this link
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              {errorMessage ??
                "Something went wrong. Please use the link from your email, or contact support."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "submitted") {
    return (
      <div className="flex min-h-screen flex-col bg-linear-to-br from-primary-50 via-white to-cyan-50">
        <PublicHeader primaryColor={primaryColor} websiteName={websiteName} />

        <div className="mt-10 flex flex-1 items-center justify-center px-4 py-10">
          <div className="w-full max-w-sm rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-gray-100">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-7 w-7 text-emerald-500" />
            </div>

            <h2 className="text-lg font-bold text-gray-800">
              Application submitted
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Thanks for reapplying. Our credentialing team will review your
              details and follow up by email within 3–5 business days.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!doctorReapplicationDetails) {
    return (
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-100 sm:p-8">
        <div className="flex items-center gap-3 text-gray-400">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="text-sm">Loading your reapplication details…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-100 sm:p-10">
      <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6 lg:px-8">
        <DoctorPublicHeader
          primaryColor={primaryColor}
          websiteName={websiteName}
        />

        <div className="mt-15 space-y-4 border-b border-gray-100 pb-6">
          {totalToUpdate > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
              <ClipboardList size={13} />
              {totalToUpdate} item{totalToUpdate === 1 ? "" : "s"} need
              {totalToUpdate === 1 ? "s" : ""} your attention
            </span>
          )}

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Complete your reapplication
            </h2>

            <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
              Update the details and documents flagged below, then resubmit for
              review.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {updatedInputFields.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary" />
                <h3 className="text-sm font-semibold text-gray-800">
                  Personal &amp; professional details
                </h3>
              </div>

              <FormFields<DoctorRegisterStep1FormData>
                fields={updatedInputFields}
                register={register}
                errors={errors}
                control={control}
                setValue={setValue}
                isDark={false}
              />
            </section>
          )}

          {visibleFileFields.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-primary" />
                <h3 className="text-sm font-semibold text-gray-800">
                  Documents
                </h3>
              </div>

              <div className="space-y-3">
                {visibleFileFields.map(renderFileField)}
              </div>
            </section>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary py-3 font-bold text-white shadow-md shadow-primary-100 transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending && <Loader2 size={16} className="animate-spin" />}

              {isPending ? "Submitting…" : "Submit application"}
            </button>

            {status === "error" && errorMessage && (
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-red-600">
                <AlertCircle size={13} className="shrink-0" />
                {errorMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
