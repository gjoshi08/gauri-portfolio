/**
 * Case file (dossier) content model.
 * A case file is a stack of documents on the investigator's desk: an
 * investigation record on top, then the reports, statements, sketches and
 * exhibits in the order the work happened. Only real project material goes
 * in here; anything not on file uses a `pending` block.
 */

export type Img = { src: string; alt: string; w: number; h: number };

export type Block =
  | { kind: "fields"; items: { label: string; value: string }[] }
  | { kind: "box"; title: string; body?: string; items?: string[]; numbered?: boolean }
  | { kind: "findings"; head: [string, string]; rows: { label: string; finding: string }[] }
  | { kind: "tally"; items: { value: string; label: string }[] }
  | { kind: "photos"; items: (Img & { caption: string })[] }
  | { kind: "statements"; items: { quote: string; label: string }[] }
  | { kind: "bars"; title: string; total: number; items: { label: string; count: number }[]; percent?: boolean; n?: number }
  | { kind: "link"; label: string; url: string; note?: string }
  | { kind: "exhibit"; image: Img; caption: string; label?: string; wide?: boolean }
  | { kind: "pair"; items: (Img & { caption: string })[] }
  | { kind: "plates"; items: (Img & { caption: string })[] }
  | { kind: "screens"; items: (Img & { title: string; points: string[] })[] }
  | { kind: "columns"; title: string; items: { title: string; points: string[] }[] }
  | { kind: "steps"; title: string; items: { title: string; body: string }[] }
  | { kind: "hand"; text: string; by?: string }
  | { kind: "pending"; title: string; body: string };

export type Doc = {
  id: string;
  /** label on the folder tab / index */
  tab: string;
  /** form code printed in the corner, e.g. FIR-001 */
  code: string;
  title: string;
  subtitle?: string;
  stamp?: string;
  blocks: Block[];
};

export type Part = { id: string; numeral: string; module: string; title: string; note: string; docs: Doc[] };

export type CaseStudy = {
  slug: string;
  opened: string;
  record: {
    subject: string;
    fields: { label: string; value: string }[];
    photo?: Img & { caption: string };
    summary: string;
    history?: { module: string; title: string; detail: string }[];
  };
  parts: Part[];
  archive?: { label: string; url: string }[];
};
