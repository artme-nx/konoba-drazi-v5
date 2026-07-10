export type SectionMeta = {
  id: string;
  label: string;
  number: string;
};

// Shared source of truth for the vertical rail nav and the page sections,
// so the diptych rhythm and the nav stay in lockstep.
export const SECTIONS: SectionMeta[] = [
  { id: "pocetak", label: "Draži", number: "01" },
  { id: "prica", label: "Priča", number: "02" },
  { id: "trpeza", label: "Trpeza", number: "03" },
  { id: "vodice", label: "Vodice", number: "04" },
  { id: "kontakt", label: "Kontakt", number: "05" },
];
