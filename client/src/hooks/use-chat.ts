// //use-chat.ts
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { api } from "@shared/routes";

// /* ================= FETCH CHAT HISTORY ================= */

// export function useChatHistory() {
//   return useQuery({
//     queryKey: [api.chat.history.path],
//     queryFn: async () => {
//       const res = await fetch(api.chat.history.path);
//       if (!res.ok) {
//         throw new Error("Failed to fetch chat history");
//       }
//       return api.chat.history.responses[200].parse(await res.json());
//     },
//   });
// }

// /* ================= SEND CHAT MESSAGE ================= */

// export function useSendMessage() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: async (data: { message: string; language: string }) => {
//       const res = await fetch(api.chat.send.path, {
//         method: api.chat.send.method,
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(data),
//       });

//       if (!res.ok) {
//         throw new Error("Failed to send message");
//       }

//       return api.chat.send.responses[200].parse(await res.json());
//     },

//     onSuccess: () => {
//       // Refresh chat history after sending message
//       queryClient.invalidateQueries({
//         queryKey: [api.chat.history.path],
//       });
//     },
//   });
// }


import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useChatHistory() {
  return useQuery({
    queryKey: ["chat-history"],
    queryFn: async () => {
      const res = await fetch("/api/chat/history");
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });
}

export function useSendMessage() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: { message: string; language: string }) => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chat-history"] });
    },
  });
}
