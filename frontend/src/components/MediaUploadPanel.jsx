import { useEffect, useState } from "react";
import { IconUpload } from "./Icons";

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
const ACCEPTED_PREFIXES = ["image/", "video/"];

/**
 * Drag-and-drop UAV/satellite image and video upload interface with local preview.
 * Frontend UI only; backend AI processing is not connected yet.
 */
export default function MediaUploadPanel() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFile(file) {
    setErrorMsg("");
    if (!file) return;

    const isSupportedType = ACCEPTED_PREFIXES.some((prefix) =>
      file.type.startsWith(prefix)
    );
    if (!isSupportedType) {
      setErrorMsg("Unsupported file type. Please select an image or video.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg("File exceeds 50 MB limit.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    handleFile(file);
  }

  function clearFile() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    setErrorMsg("");
  }

  return (
    <section
      aria-labelledby="upload-panel-heading"
      className="rounded-xl border border-slate-800/90 bg-[#0b1830] p-4 shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <h2
            id="upload-panel-heading"
            className="text-base font-semibold text-white"
          >
            UAV &amp; Satellite Media Ingestion
          </h2>
          <p className="text-xs text-slate-400">
            Local preview interface • Backend AI pipeline pending integration
          </p>
        </div>
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-cyan-300">
          UI Preview
        </span>
      </div>

      <label
        htmlFor="media-file-input"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition ${
          isDragging
            ? "border-cyan-400 bg-cyan-500/10"
            : "border-slate-700 bg-slate-900/50 hover:border-cyan-500/60"
        }`}
      >
        <IconUpload className="h-7 w-7 text-cyan-400" />
        <p className="mt-2 text-sm font-medium text-slate-200">
          Drag &amp; drop UAV video or satellite imagery here
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Supports PNG, JPG, MP4, MOV up to 50 MB (client-side preview only)
        </p>
        <input
          id="media-file-input"
          type="file"
          accept="image/*,video/*"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="sr-only"
        />
      </label>

      {errorMsg && (
        <p role="alert" className="mt-3 text-xs font-medium text-orange-300">
          {errorMsg}
        </p>
      )}

      {selectedFile && previewUrl && (
        <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="flex items-center justify-between gap-2 pb-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {selectedFile.name}
              </p>
              <p className="text-[11px] text-slate-400">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB •{" "}
                {selectedFile.type}
              </p>
            </div>
            <button
              type="button"
              onClick={clearFile}
              className="rounded border border-slate-700 px-2 py-1 text-xs text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Clear
            </button>
          </div>

          {selectedFile.type.startsWith("image/") ? (
            <img
              src={previewUrl}
              alt={`Preview of ${selectedFile.name}`}
              className="max-h-56 w-full rounded object-contain bg-slate-950"
            />
          ) : (
            <video
              src={previewUrl}
              controls
              className="max-h-56 w-full rounded bg-slate-950"
            />
          )}

          <p className="mt-2 text-[11px] text-amber-300">
            Note: Automated object detection &amp; georeferencing will run once
            the backend AI pipeline is connected.
          </p>
        </div>
      )}
    </section>
  );
}
