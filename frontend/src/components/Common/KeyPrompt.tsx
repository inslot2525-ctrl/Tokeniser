import { useState } from "react";
import { KeyRound, X } from "lucide-react";
import Button from "./Button";

interface Props {
  /** What needs a model, e.g. "Enhance" or "AI mode". */
  feature: string;
  onKey: (key: string, remember: boolean) => void;
  onClose: () => void;
}

/** Shown instead of an error when something needs Gemini and no key is set,
 * so the visitor can add their own key right here and carry on. */
export default function KeyPrompt({ feature, onKey, onClose }: Props) {
  const [key, setKey] = useState("");
  const [remember, setRemember] = useState(false);

  return (
    <form
      id="key-prompt"
      className="relative rounded-2xl border border-orange-400/30 bg-orange-500/5 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (key.trim()) onKey(key.trim(), remember);
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 text-gray-500 hover:text-white"
      >
        <X size={16} />
      </button>

      <p className="flex items-center gap-2 text-sm font-semibold text-white">
        <KeyRound size={15} className="text-orange-400" /> {feature} needs your Gemini API key
      </p>
      <p className="mt-1 text-xs leading-5 text-gray-400">
        Get a free key from{" "}
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noreferrer"
          className="text-orange-400 hover:underline"
        >
          Google AI Studio
        </a>
        . It is sent only to this app's backend and never stored there.
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Paste your Gemini API key"
          autoComplete="off"
          autoFocus
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none focus:border-orange-400/40"
        />
        <Button type="submit" disabled={!key.trim()}>
          Save key and run
        </Button>
      </div>
      <label className="mt-3 flex items-center gap-2 text-xs text-gray-500">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        Remember on this device
      </label>
    </form>
  );
}
