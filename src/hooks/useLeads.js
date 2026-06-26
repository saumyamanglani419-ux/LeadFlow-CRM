import { getLeads } from "@/features/leads/services/leadService";
import { useEffect, useState } from "react";

export default function useLeads() {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const data = await getLeads();

    //   console.log(data);

      setLeads(data.users);
    } catch (error) {
      console.log(error);
      setError("failed to fetch leads")
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter((lead) =>
    lead.firstName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return {
    filteredLeads,
    searchTerm,
    setSearchTerm,
    loading,
    error
  };
}