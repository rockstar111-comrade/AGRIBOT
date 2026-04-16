import { useChatHistory } from "@/hooks/use-chat";
import { useDiseaseHistory } from "@/hooks/use-disease";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, User, Calendar, AlertCircle } from "lucide-react";

/* =====================================================
   TYPES
===================================================== */

type ChatMessage = {
  id: number;
  userId: number;
  role: "user" | "assistant";
  content: string;
  language: string | null;
  timestamp: Date | null;
};

type DiseaseHistoryItem = {
  id: number;
  imageUrl: string;
  diseaseName: string;
  confidence?: number;
  treatment: string;
  timestamp?: string;
};

/* =====================================================
   COMPONENT
===================================================== */

export default function HistoryPage() {
  const { data: chatHistory = [], isLoading: isChatLoading } = useChatHistory();
  const {
    data: diseaseHistory = [],
    isLoading: isDiseaseLoading,
  } = useDiseaseHistory();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Activity History
        </h1>
        <p className="text-muted-foreground">
          Review your past conversations and disease detections
        </p>
      </div>

      <Tabs defaultValue="chat" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md bg-card p-1 rounded-xl border">
          <TabsTrigger value="chat">Chat History</TabsTrigger>
          <TabsTrigger value="disease">Disease Scans</TabsTrigger>
        </TabsList>

        {/* ================= CHAT HISTORY ================= */}
        <TabsContent value="chat" className="space-y-4">
          {isChatLoading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading history...
            </div>
          ) : chatHistory.length === 0 ? (
            <div className="bg-card p-12 rounded-3xl border text-center text-muted-foreground">
              No chat history available.
            </div>
          ) : (
            (chatHistory as ChatMessage[]).map((chat) => (
              <div
                key={chat.id}
                className="bg-card p-6 rounded-2xl border space-y-4"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {chat.timestamp
                    ? new Date(chat.timestamp).toLocaleString()
                    : "Just now"}
                </div>

                {chat.role === "user" && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <p className="bg-muted px-4 py-2 rounded-lg text-sm">
                      {chat.content}
                    </p>
                  </div>
                )}

                {chat.role === "assistant" && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-accent-foreground" />
                    </div>
                    <p className="px-4 py-2 text-sm text-muted-foreground">
                      {chat.content}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </TabsContent>

        {/* ================= DISEASE HISTORY ================= */}
        <TabsContent value="disease" className="space-y-4">
          {isDiseaseLoading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading history...
            </div>
          ) : diseaseHistory.length === 0 ? (
            <div className="bg-card p-12 rounded-3xl border text-center text-muted-foreground">
              No disease scan history available.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {(diseaseHistory as DiseaseHistoryItem[]).map((scan) => (
                <div
                  key={scan.id}
                  className="bg-card overflow-hidden rounded-2xl border"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={scan.imageUrl}
                      alt={scan.diseaseName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg">
                        {scan.diseaseName}
                      </h3>
                      {scan.confidence !== undefined && (
                        <span className="px-2 py-1 rounded text-xs bg-primary/20 text-primary">
                          {scan.confidence}% Conf.
                        </span>
                      )}
                    </div>

                    <div className="bg-muted p-3 rounded-xl">
                      <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase">
                        <AlertCircle className="w-3 h-3" /> Treatment
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {scan.treatment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
