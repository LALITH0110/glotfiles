import type { ReactNode } from "react"

/**
 * Every piece of guidance the create flow shows. Kept in one file so the wording
 * stays identical wherever it appears (sidebar, result panel, download dialog).
 */

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-zinc-900/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-zinc-800">
    {children}
  </code>
)

/** Shown for every combination: how to actually open the generated file. */
export function GeneralUsage() {
  return (
    <ul className="space-y-2.5 text-[13px] leading-relaxed text-zinc-600">
      <li className="flex gap-2">
        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
        <span>
          To access different file types, simply rename the file extension (e.g. <Code>.zip</Code>,{" "}
          <Code>.mp4</Code>, <Code>.jpg</Code>, etc.).
        </span>
      </li>
      <li className="flex gap-2">
        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
        <span>
          If your computer can&apos;t open <Code>.zip</Code> files, try using the command line:{" "}
          <Code>unzip filename.zip</Code>
        </span>
      </li>
      <li className="flex gap-2">
        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
        <span>
          <Code>.mp4</Code> files may not play in some video players, but work fine with popular ones
          like VLC or QuickTime Player.
        </span>
      </li>
      <li className="flex gap-2">
        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
        <span>
          These files are polyglots and may behave differently depending on the software used to open
          them.
        </span>
      </li>
    </ul>
  )
}

/** Combinations that have extra, format-specific instructions. */
export const TYPES_WITH_GUIDANCE = [
  "pdf-zip",
  "pdf-image",
  "image-mp4",
  "pdf-image-video-zip-html",
  "image-video-zip-html",
  "image-mp3",
  "mp3-zip",
  "pdf-mp3",
]

/** One "As X:" line. */
function Step({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex gap-2">
      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
      <span>
        <strong className="font-medium text-zinc-900">{label}:</strong> {children}
      </span>
    </li>
  )
}

/** The archive line shared by every combination whose ZIP isn't at byte zero. */
const UnzipStep = () => (
  <Step label="As ZIP">
    rename to <Code>.zip</Code> and use Terminal: <Code>unzip filename.zip</Code>. macOS Archive
    Utility may not open it.
  </Step>
)

/** For the MP3 combinations, which carry the second format inside the ID3 tag. */
const TagEditingNote = ({ what }: { what: string }) => (
  <Step label="Note">
    the {what} rides inside the MP3&apos;s tag, so editing the song&apos;s title or artwork in a
    music app may remove it. Keep an untouched copy.
  </Step>
)

export function hasTypeGuidance(type: string): boolean {
  return TYPES_WITH_GUIDANCE.includes(type)
}

export function TypeGuidance({ type }: { type: string }) {
  if (!hasTypeGuidance(type)) return null

  return (
    <ul className="space-y-2.5 text-[13px] leading-relaxed text-zinc-600">
      {type === "pdf-zip" && (
        <>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As PDF:</strong> rename to{" "}
              <Code>.pdf</Code> and open in any PDF viewer.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As ZIP:</strong> rename to{" "}
              <Code>.zip</Code> and use Terminal: <Code>unzip filename.zip</Code>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">Note:</strong> use Terminal for ZIP
              extraction. macOS Archive Utility may not work.
            </span>
          </li>
        </>
      )}
      {type === "pdf-image" && (
        <>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As Image:</strong> rename to{" "}
              <Code>.png</Code> or <Code>.jpg</Code> and open in any image viewer.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As PDF:</strong> rename to{" "}
              <Code>.pdf</Code> and open in any PDF viewer.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">Note:</strong> the file works as both
              image and PDF depending on the extension.
            </span>
          </li>
        </>
      )}
      {type === "image-mp4" && (
        <>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As Video:</strong> rename to{" "}
              <Code>.mp4</Code> and open in any video player.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As Image:</strong> rename to{" "}
              <Code>.ico</Code> and open in any image viewer.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">Note:</strong> both formats work
              simultaneously, a true polyglot.
            </span>
          </li>
        </>
      )}
      {type === "pdf-image-video-zip-html" && (
        <>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As Video:</strong> keep the{" "}
              <Code>.mp4</Code> extension it downloads with and open it in any video player.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As PDF:</strong> rename to{" "}
              <Code>.pdf</Code> and open in any PDF viewer.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As Image:</strong> rename to{" "}
              <Code>.ico</Code> and open in any image viewer. The image is carried in the icon
              header at the start of the file, so <Code>.png</Code> and <Code>.jpg</Code> will not
              work here.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As ZIP:</strong> rename to{" "}
              <Code>.zip</Code> and use Terminal: <Code>unzip filename.zip</Code>
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">As HTML:</strong> rename to{" "}
              <Code>.html</Code> and open it in a browser.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
            <span>
              <strong className="font-medium text-zinc-900">Note:</strong> five formats is a lot of
              work for the server. Generation usually takes a minute or two.
            </span>
          </li>
        </>
      )}
      {type === "image-video-zip-html" && (
        <>
          <Step label="As Video">
            keep the <Code>.mp4</Code> extension it downloads with and open it in any video player.
          </Step>
          <Step label="As Image">
            rename to <Code>.ico</Code> and open in any image viewer. The image is carried in the
            icon header at the start of the file, so <Code>.png</Code> and <Code>.jpg</Code> will
            not work here.
          </Step>
          <UnzipStep />
          <Step label="As HTML">
            rename to <Code>.html</Code> and open it in a browser.
          </Step>
        </>
      )}
      {type === "image-mp3" && (
        <>
          <Step label="As Audio">
            keep the <Code>.m4a</Code> extension it downloads with and open it in any music or video
            player.
          </Step>
          <Step label="As Image">
            rename to <Code>.ico</Code> and open in any image viewer. <Code>.png</Code> and{" "}
            <Code>.jpg</Code> will not work here.
          </Step>
          <Step label="Note">
            the audio is re-encoded to AAC to share the file with the image, so this one is an{" "}
            <Code>.m4a</Code>, not an <Code>.mp3</Code>.
          </Step>
        </>
      )}
      {type === "mp3-zip" && (
        <>
          <Step label="As Audio">
            keep the <Code>.mp3</Code> extension it downloads with. It plays, seeks and reports its
            length like the original.
          </Step>
          <UnzipStep />
          <TagEditingNote what="archive" />
        </>
      )}
      {type === "pdf-mp3" && (
        <>
          <Step label="As Audio">
            keep the <Code>.mp3</Code> extension it downloads with and play it anywhere.
          </Step>
          <Step label="As PDF">
            rename to <Code>.pdf</Code> and open in any PDF viewer.
          </Step>
          <TagEditingNote what="document" />
        </>
      )}
    </ul>
  )
}

/** The terms the download dialog asks the user to accept. */
export const SECURITY_INTRO =
  "These files may be interpreted differently by different programs and can potentially be used to bypass filters or security mechanisms."

export const SECURITY_TERMS = [
  "Use it only for educational, research, or testing purposes.",
  "Not use the output for malicious purposes, phishing, or exploiting vulnerabilities.",
  "Take full responsibility for any consequences of using the generated files.",
]
