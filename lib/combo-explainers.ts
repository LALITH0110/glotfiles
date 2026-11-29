/**
 * Per-combination explanatory copy.
 *
 * The generator pages previously carried ~270 words each, almost all UI chrome,
 * with only the title and a one-line description differing between them. Eight
 * of the eleven had no unique prose at all. This gives each page a real answer to
 * "what is this specific combination, and why would anyone make one", which is
 * both the thin-content fix and the passage an AI engine can actually cite.
 *
 * `mechanism` explains the structural trick honestly; `useCases` are the real
 * reasons people build these. Keep them factual, with no superlatives.
 */

export interface ComboExplainer {
  /** Answers "what is a {X} + {Y} polyglot?" in one citable paragraph. */
  what: string
  /** How the two formats structurally coexist. */
  mechanism: string
  /** Concrete, honest reasons to build one. */
  useCases: string[]
}

export const COMBO_EXPLAINERS: Record<string, ComboExplainer> = {
  "pdf-image": {
    what: "A PDF + Image polyglot is one file that a PDF reader opens as a document and an image viewer opens as a picture. Neither application is being tricked or seeing a renamed file. The same bytes genuinely satisfy both the PDF specification and the PNG or JPEG specification at once.",
    mechanism:
      "Image formats identify themselves from a signature in the first few bytes, while PDF readers scan for the %PDF header near the start of the file and read structure from the trailer at the end. That tolerance leaves room for both structures to occupy one byte stream.",
    useCases: [
      "Testing whether an upload filter validates file type by extension, MIME type, or actual content",
      "CTF challenges where a submitted image also has to be a readable document",
      "Sending one attachment that opens sensibly whichever way the recipient's software treats it",
    ],
  },
  "image-zip": {
    what: "An Image + ZIP polyglot displays as an ordinary picture and extracts as a complete archive. Opening it in an image viewer shows the image; passing the same file to an unzip tool yields the archived contents.",
    mechanism:
      "ZIP readers locate the end-of-central-directory record by scanning backwards from the end of the file, so an archive does not have to begin at byte zero. That lets the image data sit in front of it while the archive stays fully valid.",
    useCases: [
      "The classic CTF steganography setup, where an innocuous image hides a payload in plain sight",
      "Checking that a scanner inspects entire file contents rather than stopping at the image header",
      "Bundling source files alongside the rendered image they produce, as a single download",
    ],
  },
  "pdf-zip": {
    what: "A PDF + ZIP polyglot reads as a normal document in any PDF viewer and unpacks as a normal archive in any ZIP tool. One file, two complete and independently valid structures.",
    mechanism:
      "PDF tolerates leading bytes before its header and locates its object table from the trailer, while ZIP locates its central directory from the end. Both formats read inward from opposite directions, so they can share a file without either being malformed.",
    useCases: [
      "Shipping a report together with the raw data behind it, as one attachment",
      "Security research into file-type detection, where a document and an archive share a signature",
      "CTF challenges that require finding a second format hidden inside a readable document",
    ],
  },
  "pdf-mp4": {
    what: "A PDF + Video polyglot opens as a readable document in a PDF viewer and plays as video in a media player. The file is simultaneously a valid document and valid MP4 container.",
    mechanism:
      "MP4 files are built from a sequence of length-prefixed atoms, and readers skip atoms they do not recognise. Placing the PDF structure inside an ignored atom keeps the video valid while leaving the document intact.",
    useCases: [
      "Distributing a talk recording alongside its written transcript in a single file",
      "Testing how content-inspection pipelines classify a file with two valid container formats",
      "Demonstrating MP4 atom parsing behaviour in teaching material",
    ],
  },
  "zip-mp4": {
    what: "A ZIP + Video polyglot plays as a normal video and extracts as a normal archive. Media players stream it; archive tools unpack it.",
    mechanism:
      "The MP4 atom structure is read from the front and skips unknown atoms, while the ZIP central directory is found by scanning from the end. Neither reader is disturbed by the other's data.",
    useCases: [
      "Shipping a video with its project files, subtitles or assets attached to the same file",
      "Testing whether media-upload validation inspects beyond the container header",
      "CTF challenges built around media file internals",
    ],
  },
  "image-mp4": {
    what: "An Image + Video polyglot shows a still image in an image viewer and plays footage in a media player, a genuine dual-format file rather than a thumbnail embedded in metadata.",
    mechanism:
      "Both formats are identified from structures near the start of the file, so the layout has to interleave carefully: the image signature stays where viewers expect it while the MP4 atom chain remains walkable from its own offset.",
    useCases: [
      "Pairing a poster frame with the clip it represents in one file",
      "Testing thumbnail-generation and media-validation pipelines against ambiguous input",
      "CTF and forensics exercises on magic-byte based file identification",
    ],
  },
  "pdf-html": {
    what: "A PDF + HTML polyglot opens as a document in a PDF reader and renders as a web page in a browser. The same file is both a printable document and a live page.",
    mechanism:
      "Browsers parse HTML leniently and ignore bytes they cannot interpret as markup, while PDF readers tolerate content before the %PDF header. Each parser finds its own structure and disregards the rest.",
    useCases: [
      "Publishing documentation that reads correctly whether opened in a browser or a PDF reader",
      "Testing how upload filters and email gateways classify dual-parse content",
      "Research into browser and PDF parser leniency",
    ],
  },
  "html-zip": {
    what: "An HTML + ZIP polyglot renders as a web page in a browser and extracts as a complete archive in any unzip tool. The page can document exactly the files the same download contains, because the documentation and the archive are one file rather than two.",
    mechanism:
      "ZIP readers find an archive by scanning backwards from the end of the file for the central directory, so the archive does not need to start at byte zero. That leaves the front of the file free for a full HTML document, and the archive's stored offsets are rewritten to account for the page sitting in front of it.",
    useCases: [
      "Shipping a project's README and its source archive as a single download",
      "Handing over a dataset alongside the page that explains its columns and licence",
      "Checking whether an upload filter reads a file's actual structure or trusts its extension",
    ],
  },
  "pdf-video-zip": {
    what: "A triple polyglot valid as a PDF document, an MP4 video and a ZIP archive at the same time: three complete format structures sharing one file.",
    mechanism:
      "It combines all three tricks: the MP4 atom chain skips unrecognised regions, PDF reads inward from its header and trailer, and ZIP finds its central directory from the end of the file.",
    useCases: [
      "Delivering a recording, its written notes and its supporting files as a single artifact",
      "Stress-testing content-inspection tooling against a file with three valid identities",
      "Advanced CTF challenges with multiple nested formats to discover",
    ],
  },
  "zip-video-image": {
    what: "A triple polyglot that plays as video, displays as an image and extracts as an archive. Three formats, one set of bytes, all independently valid.",
    mechanism:
      "The image signature sits where viewers look for it, the MP4 atom chain remains walkable, and the ZIP central directory is discovered by scanning backwards: three readers, three entry points, no conflict.",
    useCases: [
      "Packaging a clip, its cover image and its assets as one download",
      "Testing multi-stage media validation pipelines",
      "Forensics training on files that resist single-format classification",
    ],
  },
  "image-video-pdf": {
    what: "A triple polyglot valid as an image, an MP4 video and a PDF document simultaneously: each opens correctly in its own application with no conversion step.",
    mechanism:
      "The image header stays at the front for viewers, the MP4 atom structure carries the remaining formats in regions media players skip, and the PDF structure is located from its own header and trailer.",
    useCases: [
      "Distributing a still, its footage and its written documentation together",
      "Probing how classification tools resolve a file with three competing signatures",
      "Demonstrating format-detection ambiguity in security teaching",
    ],
  },
  "pdf-video-image-zip": {
    what: "The four-format polyglot: one file that is at once a valid PDF, a valid MP4, a valid image and a valid ZIP archive. Four applications, four correct interpretations, one set of bytes.",
    mechanism:
      "Each format is located differently: image by leading signature, MP4 by its atom chain, PDF by header and trailer, ZIP by scanning back from the end, and those four strategies can be satisfied simultaneously with careful layout.",
    useCases: [
      "Demonstrating just how far file-format ambiguity extends",
      "Testing whether a security pipeline detects every format present, not just the first",
      "Building CTF challenges with several layers to uncover",
    ],
  },
  "pdf-image-video-zip-html": {
    what: "The five-format polyglot: one file that a PDF reader opens as a document, an image viewer opens as a picture, a media player plays as video, an archive tool extracts as a ZIP, and a browser renders as a web page. Five applications, five correct interpretations, one set of bytes.",
    mechanism:
      "Every format is located by a different rule, and the layout satisfies all five at once. The opening bytes serve as both an image header and a length-prefixed MP4 box that players skip, the HTML document sits inside one of those skipped regions wrapped so browsers render only the markup, the PDF is found from its header near the start and its trailer at the end, and the ZIP central directory is discovered by scanning backwards from the end of the file.",
    useCases: [
      "Showing that format detection based on a single signature can be wrong five ways at once",
      "Testing whether an inspection pipeline enumerates every format in a file or stops at the first match",
      "Building CTF challenges where each layer discovered reveals another",
    ],
  },
  "image-video-zip-html": {
    what: "An Image + Video + ZIP + HTML polyglot is one file that an image viewer opens as a picture, a media player plays as video, an archive tool extracts as a ZIP, and a browser renders as a web page. It is the five-format layout without the PDF, for when a document is the one thing you don't need.",
    mechanism:
      "The opening bytes are an icon header that doubles as a length-prefixed MP4 box players skip. The web page sits inside a skipped MP4 region, wrapped in comments so browsers render only the markup, with its character encoding declared near the top of the file where browsers look for it. The ZIP central directory is found by scanning backwards from the end.",
    useCases: [
      "Shipping a clip with its cover image, its source files and a page that explains them, as one download",
      "Testing whether an upload pipeline classifies a file by its first signature or by everything in it",
      "CTF challenges with four layers to uncover and no document among them",
    ],
  },
  "image-mp3": {
    what: "An Image + Audio polyglot shows a picture in an image viewer and plays a track in a music player. It is cover art that is also the song, rather than a song carrying its artwork as metadata.",
    mechanism:
      "The file opens with an icon header that is also a length-prefixed MP4 box, which players skip on their way to the audio. Because that trick lives in the MP4 container, the uploaded MP3 is re-encoded to AAC, and the result is an .m4a file.",
    useCases: [
      "Sharing a track and its artwork as a single file",
      "Testing how media and image pipelines handle a file that is legitimately both",
      "Forensics and CTF exercises built around audio containers",
    ],
  },
  "mp3-zip": {
    what: "An Audio + ZIP polyglot is a real MP3 that also extracts as a ZIP archive. It plays, seeks and reports its length exactly like the original track, and an unzip tool pulls out the files packed alongside it.",
    mechanism:
      "MP3 players skip the ID3 tag at the front of the file by its declared size, so the archive's files are carried there, in the frame ID3 defines for attached objects. Only the small central directory follows the audio, where ZIP tools look for it, and its offsets are rewritten to point back into the tag.",
    useCases: [
      "Releasing a track together with its stems, lyrics or project files",
      "Testing whether an audio upload filter inspects tag contents or only the audio frames",
      "CTF challenges hiding an archive inside a song",
    ],
  },
  "pdf-mp3": {
    what: "A PDF + Audio polyglot is a real MP3 that also opens as a PDF. Music players play the track untouched, and a PDF reader shows the document.",
    mechanism:
      "The PDF is carried as the first frame of the MP3's ID3 tag, which every player skips by its declared size. That puts the %PDF header within the first hundred bytes, where readers look for it, and a copy of the PDF trailer at the end of the file lets readers find its cross-reference table.",
    useCases: [
      "Shipping a recording with its transcript, liner notes or sheet music in one file",
      "Testing whether a document filter looks beyond a file's audio signature",
      "CTF challenges where a song turns out to be a document",
    ],
  },
}

export const getExplainer = (type: string): ComboExplainer | undefined =>
  COMBO_EXPLAINERS[type]
