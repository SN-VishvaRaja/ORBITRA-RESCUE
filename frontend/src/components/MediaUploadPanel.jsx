import { useEffect, useState } from "react";
import { IconUpload } from "./Icons";
import { analyzeImage } from "../services/api";

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;
const ACCEPTED_PREFIXES = ["image/", "video/"];

export default function MediaUploadPanel({ onAnalysisComplete = () => {} }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleFile(file) {
    setErrorMsg("");
    onAnalysisComplete(null);
    if (!file) return;
    const supported = ACCEPTED_PREFIXES.some((prefix) =>
      file.type.startsWith(prefix)
    );
    if (!supported) {
      setErrorMsg("Choose an image or video file.");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg("File exceeds the 50 MB limit.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  }

  function clearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl("");
    setErrorMsg("");
    onAnalysisComplete(null);
  }

  async function runAnalysis() {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) return;
    setIsAnalyzing(true);
    setErrorMsg("");
    try {
      const result = await analyzeImage(selectedFile);
      onAnalysisComplete(result);
    } catch (error) {
      setErrorMsg(error.message || "Unable to analyze this image.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <section aria-labelledby="upload-panel-heading" className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <h2 id="upload-panel-heading" className="text-base font-semibold text-white">
            UAV &amp; Satellite Media Ingestion
          </h2>
          <p className="text-xs text-slate-400">
            Image uploads can be sent to the configured backend detection model.
          </p>
        </div>
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-cyan-300">
          50 MB max
        </span>
      </div>

      <label
        htmlFor="media-file-input"
        onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition ${isDragging ? "border-cyan-400 bg-cyan-500/10" : "border-slate-700 bg-slate-900/50 hover:border-cyan-500/60"}`}
      >
        <IconUpload className="h-7 w-7 text-cyan-400" />
        <p className="mt-2 text-sm font-medium text-slate-200">Drag &amp; drop an image or video here</p>
        <p className="mt-1 text-xs text-slate-400">JPEG, PNG, WebP or video preview • Images are analyzed by the backend</p>
        <input
          id="media-file-input"
          type="file"
          accept="image/jpeg,image/png,image/webp,video/*"
          onChange={(event) => handleFile(event.target.files?.[0])}
          className="sr-only"
        />
      </label>

      {errorMsg && <p role="alert" className="mt-3 text-xs font-medium text-orange-300">{errorMsg}</p>}

      {selectedFile && previewUrl && (
        <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="flex items-center justify-between gap-2 pb-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{selectedFile.name}</p>
              <p className="text-[11px] text-slate-400">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type}
              </p>
            </div>
            <button type="button" onClick={clearFile} className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-300 hover:bg-slate-800">
              Clear
            </button>
          </div>

          {selectedFile.type.startsWith("image/") ? (
            <img src={previewUrl} alt={`Preview of ${selectedFile.name}`} className="max-h-56 w-full rounded bg-slate-950 object-contain" />
          ) : (
            <video src={previewUrl} controls className="max-h-56 w-full rounded bg-slate-950" />
          )}

          {selectedFile.type.startsWith("image/") ? (
            <button
              type="button"
              onClick={runAnalysis}
              disabled={isAnalyzing}
              className="mt-3 w-full rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-100 hover:bg-cyan-500/25 disabled:cursor-wait disabled:opacity-60"
            >
              {isAnalyzing ? "Analyzing image..." : "Run AI image analysis"}
            </button>
          ) : (
            <p className="mt-2 text-[11px] text-amber-300">Video playback is available. Frame extraction and video inference are not implemented yet.</p>
          )}
        </div>
      )}
    </section>
  );
}
