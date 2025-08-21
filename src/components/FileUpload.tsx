import React, { useRef, ChangeEvent } from 'react';

interface FileUploadProps {
  onUpload: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="file-upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-label="file upload"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="p-2 bg-blue-500 text-white rounded"
      >
        Upload File
      </button>
    </div>
  );
};

export default FileUpload;
