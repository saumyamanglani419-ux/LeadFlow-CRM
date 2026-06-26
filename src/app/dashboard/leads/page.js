"use client";

import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Loader from "@/components/ui/Loader";
import LeadTable from "@/features/leads/components/LeadTable";
import SearchBar from "@/features/leads/components/SearchBar";
import useLeads from "@/hooks/useLeads";

export default function LeadsPage() {
  const { filteredLeads, searchTerm, setSearchTerm, loading,error } = useLeads();

  if (loading) {
    return <Loader />;
  }

  if (error) {
  return <ErrorState message={error} />;
}

  if (filteredLeads.length === 0) {
    return <EmptyState message="No Leads Found" />;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Leads</h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
      />

      <LeadTable leads={filteredLeads} />
    </div>
  );
}
