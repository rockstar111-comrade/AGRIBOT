// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { api } from "@shared/routes";

// export function useDiseaseHistory() {
//   return useQuery({
//     queryKey: [api.disease.history.path],
//     queryFn: async () => {
//       const res = await fetch(api.disease.history.path);
//       if (!res.ok) throw new Error("Failed to fetch disease history");
//       return api.disease.history.responses[200].parse(await res.json());
//     },
//   });
// }

// export function useAnalyzeDisease() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: async (data: { image: string; language: string }) => {
//       const res = await fetch(api.disease.analyze.path, {
//         method: api.disease.analyze.method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!res.ok) throw new Error("Failed to analyze image");
//       return api.disease.analyze.responses[200].parse(await res.json());
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: [api.disease.history.path] });
//     },
//   });
// }


// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// /* ===========================
//    IMAGE DISEASE ANALYSIS
// =========================== */

// export function useAnalyzeDisease() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: async (data: {
//       imageBase64: string;
//       language: string;
//     }) => {
//       const res = await fetch("/api/disease/image", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include", // ✅ IMPORTANT
//         body: JSON.stringify(data),
//       });

//       if (!res.ok) {
//         throw new Error(await res.text());
//       }

//       return res.json();
//     },

//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["disease-history"] });
//     },
//   });
// }

// /* ===========================
//    DISEASE HISTORY (FIX)
// =========================== */

// export function useDiseaseHistory() {
//   return useQuery({
//     queryKey: ["disease-history"],
//     queryFn: async () => {
//       const res = await fetch("/api/disease/history", {
//         credentials: "include", // ✅ IMPORTANT
//       });

//       if (!res.ok) {
//         throw new Error("Failed to fetch disease history");
//       }

//       return res.json();
//     },
//   });
// }


// //use-disease.ts
// import { useMutation, useQuery } from "@tanstack/react-query";

// /* ================= HISTORY ================= */

// export function useDiseaseHistory() {
//   return useQuery({
//     queryKey: ["disease-history"],
//     queryFn: async () => {
//       const res = await fetch("/api/disease/history", {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Failed to fetch disease history");
//       return res.json();
//     },
//   });
// }

// /* ================= IMAGE ANALYSIS ================= */

// export function useAnalyzeDisease() {
//   return useMutation({
//     mutationFn: async (data: {
//       imageBase64: string;
//       language: string;
//     }) => {
//       const res = await fetch("/api/disease/image", {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });

//       if (!res.ok) {
//         throw new Error(await res.text());
//       }

//       return res.json();
//     },
//   });
// }



import { useMutation, useQuery } from "@tanstack/react-query";

/* ================= HISTORY ================= */

export function useDiseaseHistory() {
  return useQuery({
    queryKey: ["disease-history"],
    queryFn: async () => {
      const res = await fetch("http://localhost:5000/api/disease/history");

      if (!res.ok) {
        throw new Error("Failed to fetch disease history");
      }

      return res.json();
    },
  });
}

/* ================= IMAGE ANALYSIS ================= */

export function useAnalyzeDisease() {
  return useMutation({
    mutationFn: async (data: {
      imageBase64: string;
      language: string;
    }) => {
      const res = await fetch("http://localhost:5000/api/disease/image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("API Error:", errorText);
        throw new Error(errorText || "Failed to analyze image");
      }

      return res.json();
    },

    onError: (error) => {
      console.error("Analyze Error:", error);
    },
  });
}