import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react";
import type { PatientProfile } from "@/types/patient";
import { calculateAge } from "@/helpers/patient/profile.helper";
import { PatientProfileOption } from "./patient-profile-option";

interface PatientSelectionStepProps {
  patients: PatientProfile[];
  activePatient: PatientProfile | null;
  selectedPatientId: string | null;
  onSelectPatient: (patientId: string) => void;
  primaryColor?: string;
}

export const PatientSelectionStep = ({
  patients,
  activePatient,
  selectedPatientId,
  onSelectPatient,
  primaryColor,
}: PatientSelectionStepProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRelation, setSelectedRelation] = useState<string>("ALL");

  const availablePatients: PatientProfile[] = useMemo(() => {
    if (patients.length > 0) return patients;
    return activePatient ? [activePatient] : [];
  }, [patients, activePatient]);

  const selectedProfile = useMemo(
    () =>
      availablePatients.find((p) => p.patient?.id === selectedPatientId) ||
      activePatient ||
      null,
    [availablePatients, selectedPatientId, activePatient],
  );

  const uniqueRelations = useMemo(() => {
    const relations = new Set<string>();
    availablePatients.forEach((p) => {
      if (p.patient?.relation) {
        relations.add(p.patient.relation.toUpperCase());
      }
    });
    return Array.from(relations);
  }, [availablePatients]);

  const filteredPatients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return availablePatients.filter((profile) => {
      const patient = profile.patient;
      if (!patient?.id) return false;

      const matchesRelation =
        selectedRelation === "ALL" ||
        patient.relation?.toUpperCase() === selectedRelation;

      if (!matchesRelation) return false;
      if (!query) return true;

      return (
        patient.displayName?.toLowerCase().includes(query) ||
        patient.relation?.toLowerCase().includes(query) ||
        patient.patientNumber?.toLowerCase().includes(query) ||
        patient.medicalInformation?.bloodGroup?.toLowerCase().includes(query)
      );
    });
  }, [availablePatients, searchQuery, selectedRelation]);

  const handleSelect = (patientId: string) => {
    onSelectPatient(patientId);
    setIsPickerOpen(false);
    setSearchQuery("");
    setSelectedRelation("ALL");
  };

  const hasMultipleProfiles = availablePatients.length > 1;
  const showSearchControls = availablePatients.length > 4;
  const selectedPatient = selectedProfile?.patient;
  const selectedAge = calculateAge(selectedPatient?.dateOfBirth);

  return (
    <div
      id="all-available-patients"
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            style={{
              backgroundColor: primaryColor ? `${primaryColor}1A` : undefined,
              color: primaryColor || undefined,
            }}
          >
            <Users size={14} />
          </span>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Who is this appointment for?
            </h2>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
          <Users size={12} className="text-gray-500" />
          <span>
            {availablePatients.length}{" "}
            {availablePatients.length === 1 ? "Profile" : "Profiles"}
          </span>
        </span>
      </div>

      {availablePatients.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 p-6 text-center text-xs text-gray-500">
          No patient profiles found. Please create a patient profile to
          continue.
        </div>
      ) : (
        <div className="space-y-3">
          {selectedPatient ? (
            <div
              className="flex flex-col gap-3 rounded-2xl border border-primary/40 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: primaryColor ? `${primaryColor}66` : undefined,
                backgroundColor: primaryColor ? `${primaryColor}0A` : undefined,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                {selectedPatient.imageUrl?.url ? (
                  <img
                    src={selectedPatient.imageUrl.url}
                    alt={selectedPatient.displayName}
                    className="size-11 shrink-0 rounded-xl object-cover ring-1 ring-gray-200"
                  />
                ) : (
                  <div
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm"
                    style={{ backgroundColor: primaryColor || undefined }}
                  >
                    <UserRound size={20} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="truncate text-sm font-bold text-gray-900">
                      {selectedPatient.displayName}
                    </h3>

                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold capitalize text-blue-700">
                      {selectedPatient.relation?.toLowerCase() || "self"}
                    </span>

                    {selectedPatient.id === activePatient?.patient?.id && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                        <ShieldCheck size={10} />
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-gray-500">
                    {selectedPatient.gender && (
                      <span className="capitalize">
                        {selectedPatient.gender.toLowerCase()}
                      </span>
                    )}
                    {selectedAge !== null && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span>{selectedAge} yrs</span>
                      </>
                    )}
                    {selectedPatient.medicalInformation?.bloodGroup && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span className="inline-flex items-center gap-0.5 font-medium text-rose-600">
                          <Droplets size={10} />
                          {selectedPatient.medicalInformation.bloodGroup}
                        </span>
                      </>
                    )}
                    {selectedPatient.patientNumber && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span className="font-mono text-[10px] text-gray-400">
                          #{selectedPatient.patientNumber}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {hasMultipleProfiles && (
                <button
                  type="button"
                  onClick={() => setIsPickerOpen((prev) => !prev)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-xs transition-colors hover:bg-gray-50 hover:text-gray-900 cursor-pointer"
                >
                  <span>{isPickerOpen ? "Close" : "Change Profile"}</span>
                  {isPickerOpen ? (
                    <ChevronUp size={14} className="text-gray-500" />
                  ) : (
                    <ChevronDown size={14} className="text-gray-500" />
                  )}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="w-full rounded-xl border border-dashed border-gray-300 bg-gray-50/70 p-4 text-center text-xs font-medium text-gray-600 hover:bg-gray-100"
            >
              Select a patient profile for this appointment
            </button>
          )}

          {/* Expandable Searchable Profile Picker (Scales to 50+ profiles cleanly) */}
          {(isPickerOpen || !selectedPatient) && hasMultipleProfiles && (
            <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-3.5 space-y-3">
              {/* Search & Relation Filters */}
              {showSearchControls && (
                <div className="space-y-2.5">
                  <div className="relative">
                    <Search
                      size={14}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, relation, blood group, or #ID..."
                      className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-8 text-xs text-gray-800 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  {uniqueRelations.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedRelation("ALL")}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          selectedRelation === "ALL"
                            ? "bg-primary text-white"
                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                        }`}
                        style={{
                          backgroundColor:
                            selectedRelation === "ALL"
                              ? primaryColor || undefined
                              : undefined,
                        }}
                      >
                        All ({availablePatients.length})
                      </button>

                      {uniqueRelations.map((relation) => {
                        const isActiveFilter = selectedRelation === relation;
                        return (
                          <button
                            key={relation}
                            type="button"
                            onClick={() => setSelectedRelation(relation)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                              isActiveFilter
                                ? "bg-primary text-white"
                                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                            }`}
                            style={{
                              backgroundColor: isActiveFilter
                                ? primaryColor || undefined
                                : undefined,
                            }}
                          >
                            {relation.toLowerCase()}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Scrollable Compact Profile List */}
              {filteredPatients.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 bg-white py-6 text-center text-xs text-gray-500">
                  No profiles match "{searchQuery}".
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
                  {filteredPatients.map((profile) => {
                    const patientId = profile.patient?.id;

                    if (!patientId) return null;

                    return (
                      <PatientProfileOption
                        key={patientId}
                        profile={profile}
                        isSelected={patientId === selectedPatient?.id}
                        isActiveProfile={
                          patientId === activePatient?.patient?.id
                        }
                        primaryColor={primaryColor}
                        onSelect={handleSelect}
                      />
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-between px-1 text-[11px] text-gray-400">
                <span>
                  Showing {filteredPatients.length} of{" "}
                  {availablePatients.length} profiles
                </span>
                {showSearchControls && <span>Scroll to browse more</span>}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
