import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { EmotionalDNA, EmotionalEvent } from "@/lib/emotionalDNA";

interface AddEventParams {
  emotion: "fear" | "greed" | "panic" | "fomo" | "freeze";
  event: string;
  impact: number;
}

export function useEmotionalDNA() {
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch } = useQuery<EmotionalDNA>({
    queryKey: ["emotional-dna"],
    queryFn: async () => {
      const response = await fetch("/api/emotional-dna");
      if (!response.ok) {
        throw new Error("Failed to fetch emotional DNA");
      }
      return response.json();
    },
    staleTime: 30000, // 30 seconds
  });

  const addEventMutation = useMutation({
    mutationFn: async (eventData: AddEventParams) => {
      const response = await fetch("/api/emotional-dna/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });
      
      if (!response.ok) {
        throw new Error("Failed to add emotional event");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emotional-dna"] });
    },
  });

  const toggleAutoCorrection = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/emotional-dna/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      
      if (!response.ok) {
        throw new Error("Failed to toggle auto-correction");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["emotional-dna"] });
    },
  });

  return {
    dna: data,
    isLoading,
    error,
    refetch,
    addEvent: (eventData: AddEventParams) => addEventMutation.mutate(eventData),
    toggleAutoCorrection: () => toggleAutoCorrection.mutate(),
    isAddingEvent: addEventMutation.isPending,
    isTogglingCorrection: toggleAutoCorrection.isPending,
  };
}
