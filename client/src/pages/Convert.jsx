import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FileUp,
  RefreshCw,
  Sparkles,
  UploadCloud,
} from "lucide-react";

const formats = [
  "PDF → Word",
  "PDF → Excel",
  "Image → PDF",
  "Word → PDF",
];

export default function Convert() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFormat, setSelectedFormat] = useState("PDF → Word");

  const fileInputRef = useRef(null);

  const handleChooseFile = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleConvert = () => {
    if (!selectedFile) {
      alert("Please choose a file first.");
      return;
    }

    alert(
      `Selected File:\n${selectedFile.name}\n\nConversion:\n${selectedFormat}`
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Conversion Studio
        </p>

        <h1 className="mt-3 text-3xl font-semibold text-white">
          Convert your files
        </h1>

        <p className="mt-3 text-slate-400">
          Upload your document and choose the output format.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">

        <div className="rounded-[2rem] border border-dashed border-cyan-400 bg-cyan-500/10 p-8 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20">

            <UploadCloud size={34} className="text-cyan-300"/>

          </div>

          <h2 className="mt-5 text-3xl font-bold text-white">
            Drop files here
          </h2>

          <p className="mt-3 text-slate-400">
            Drag & Drop or choose a file.
          </p>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            hidden
          />

          <button
            onClick={handleChooseFile}
            className="mt-8 rounded-full bg-white px-6 py-3 font-bold"
          >
            <FileUp className="inline mr-2" size={18}/>
            Choose Files
          </button>

          {selectedFile && (
            <div className="mt-6 text-green-400 font-semibold">
              Selected File:
              <br />
              {selectedFile.name}
            </div>
          )}

        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6">

          <div className="flex items-center gap-2 text-cyan-300 font-bold">

            <Sparkles size={18}/>

            Quick Settings

          </div>

          <div className="mt-6 space-y-3">

            {formats.map((format) => (

              <label
                key={format}
                className="flex justify-between rounded-xl border border-white/10 bg-white/5 p-4 cursor-pointer"
              >

                <span>{format}</span>

                <input
                  type="radio"
                  checked={selectedFormat === format}
                  onChange={() => setSelectedFormat(format)}
                />

              </label>

            ))}

          </div>

          <button
            onClick={handleConvert}
            className="mt-8 rounded-full bg-cyan-500 px-6 py-3 font-bold text-black"
          >
            Convert Now
            <RefreshCw className="inline ml-2" size={18}/>
          </button>

        </div>

      </div>

    </motion.div>
  );
}