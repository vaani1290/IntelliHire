import React, { useState } from "react";

type Props = {
  onFiles: (files: FileList | null) => void;
  isParsing: boolean;
  progress: number;
};

export default function DropZone({ onFiles, isParsing, progress }: Props) {
  const [drag, setDrag] = useState(false);

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
        drag ? "border-blue-500 bg-blue-50" : "border-gray-400"
      }`}
      onDragOver={(e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDrag(false);
        onFiles(e.dataTransfer.files);
      }}
    >
      {isParsing ? (
        <p className="text-gray-500">Parsing... {progress}%</p>
      ) : (
        <p className="text-gray-600">Drag & Drop your file here, or click to upload</p>
      )}
    </div>
  );
}
