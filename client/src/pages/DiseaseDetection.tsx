import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useAnalyzeDisease } from "@/hooks/use-disease";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Upload, X, AlertTriangle, CheckCircle, Loader2, Scan } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DiseaseDetectionPage() {
  const [image, setImage] = useState<string | null>(null);
  const [language, setLanguage] = useState("en");
  const [result, setResult] = useState<{ diseaseName: string; treatment: string; confidence: number } | null>(null);
  
  const analyzeMutation = useAnalyzeDisease();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setResult(null); // Clear previous result
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
  });

  const handleAnalyze = () => {
    if (!image) return;
    analyzeMutation.mutate(
      { imageBase64: image, language },
      {
        onSuccess: (data) => setResult(data),
      }
    );
  };

  const clearImage = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Disease Detection</h1>
          <p className="text-muted-foreground">Upload a photo to diagnose crop issues</p>
        </div>
        <LanguageSelector value={language} onChange={setLanguage} />
      </div>

      {/* <div className="grid md:grid-cols-2 gap-8"> */}
      <div className="flex flex-col gap-8">
        {/* Upload Area */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-3xl shadow-xl shadow-black/5 border border-border">
            {!image ? (
              <div
                {...getRootProps()}
                className={`
                  border-3 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300
                  ${isDragActive 
                    ? "border-primary bg-primary/5 scale-[1.02]" 
                    : "border-border hover:border-primary/50 hover:bg-muted"}
                `}
              >
                <input {...getInputProps()} />
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Upload Photo</h3>
                <p className="text-sm text-muted-foreground">
                  Drag & drop your crop image here, or click to browse
                </p>
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden group">
                {/* <img src={image} alt="Uploaded crop" className="w-full h-64 object-cover" /> */}
                <img
                        src={image}
                        alt="Uploaded crop"
                        className="w-full max-h-[300px] object-contain rounded-2xl"
                      />
                <button
                  onClick={clearImage}
                  className="absolute top-4 right-4 p-2 bg-card/90 text-foreground rounded-full hover:bg-card hover:text-destructive transition-all shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!image || analyzeMutation.isPending}
              className="w-full mt-6 py-4 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200 flex items-center justify-center gap-2"
            >
              {analyzeMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Image"
              )}
            </button>
          </div>
        </div>

        {/* Results Area */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card p-8 rounded-3xl shadow-xl shadow-black/5 border border-border h-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  {result.diseaseName.toLowerCase().includes("healthy") ? (
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-destructive/10 text-destructive rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{result.diseaseName}</h2>
                    <p className="text-sm font-medium text-muted-foreground">Confidence: {result.confidence}%</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Treatment / Recommendation</h3>
                    <div className="bg-muted p-6 rounded-2xl border border-border text-foreground leading-relaxed">
                      <div className="whitespace-pre-line">
                        {result.treatment.replace(/\*\*/g, "")}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-muted/30 rounded-3xl border border-dashed border-border">
                <div className="w-16 h-16 bg-card shadow-sm rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                  <Scan className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-foreground">No Analysis Yet</h3>
                <p className="text-sm text-muted-foreground max-w-xs mt-2">
                  Upload an image and click "Analyze" to see detailed disease diagnosis and treatment plans.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}



// //diseaseDetection.tsx
// import { useState, useCallback } from "react";
// import { useDropzone } from "react-dropzone";
// import { useAnalyzeDisease } from "@/hooks/use-disease";
// import { LanguageSelector } from "@/components/LanguageSelector";

// export default function DiseaseDetectionPage() {
//   const [image, setImage] = useState<string | null>(null);
//   const [language, setLanguage] = useState("en");
//   const [result, setResult] = useState<any>(null);

//   const analyze = useAnalyzeDisease();

//   const onDrop = useCallback((files: File[]) => {
//     const reader = new FileReader();
//     reader.onload = () => {
//       setImage(reader.result as string);
//       setResult(null);
//     };
//     reader.readAsDataURL(files[0]);
//   }, []);

//   const { getRootProps, getInputProps } = useDropzone({
//     accept: { "image/*": [] },
//     maxFiles: 1,
//     onDrop,
//   });

//   const handleAnalyze = () => {
//     if (!image) return;
//     analyze.mutate(
//       { imageBase64: image, language },
//       { onSuccess: setResult }
//     );
//   };

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <LanguageSelector value={language} onChange={setLanguage} />

//       {!image ? (
//         <div {...getRootProps()} className="border p-10 text-center">
//           <input {...getInputProps()} />
//           Upload crop image
//         </div>
//       ) : (
//         <img src={image} className="rounded-xl" />
//       )}

//       <button onClick={handleAnalyze} disabled={!image}>
//         Analyze Image
//       </button>

//       {result && (
//         <div className="bg-muted p-6 rounded-xl">
//           <h2>{result.diseaseName}</h2>
//           <p>Confidence: {result.confidence}%</p>
//           <p>{result.treatment}</p>
//         </div>
//       )}
//     </div>
//   );
// }
