export type ServiceGroup = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  cta: string;
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "molerski-radovi",
    name: "Molerski radovi i krečenje",
    description:
      "Precizni molerski radovi i krečenje enterijera, uz pažljivu pripremu površina i urednu završnu obradu.",
    tags: [
      "molerski radovi",
      "krečenje",
      "krečenje stanova",
      "krečenje kuća",
      "krečenje poslovnih prostora",
    ],
    cta: "Zatražite procenu",
  },
  {
    id: "priprema-zidova",
    name: "Priprema zidova",
    description:
      "Kvalitetan završni izgled počinje dobrom pripremom: guljenje starih slojeva, gletovanje, brušenje i priprema zidova za boju ili dekorativnu tehniku.",
    tags: [
      "guljenje starih slojeva",
      "gletovanje",
      "brušenje",
      "priprema zidova",
      "sanacija neravnina",
      "priprema podloge za završnu obradu",
    ],
    cta: "Pošaljite upit",
  },
  {
    id: "dekorativne-tehnike",
    name: "Dekorativne tehnike",
    description:
      "Dekorativne tehnike kao što su Sahara, spatulati, mermer i venecijanski efekti za zidove koji postaju centralni detalj enterijera.",
    tags: [
      "dekorativne tehnike",
      "Sahara",
      "spatulati",
      "mermer efekat",
      "venecijanski efekat",
      "dekorativni zidovi",
      "teksturne završne obrade",
    ],
    cta: "Dogovorite konsultaciju",
  },
  {
    id: "ukrasne-lajsne",
    name: "Ukrasne lajsne i dekorativni detalji",
    description:
      "Ugradnja ukrasnih zidnih, gipsanih, stiropor i plafonskih lajsni, kao i izrada dekorativnih ramova i panela za elegantan enterijer.",
    tags: [
      "ukrasne lajsne",
      "zidne lajsne",
      "gipsane lajsne",
      "stiropor lajsne",
      "plafonske lajsne",
      "dekorativni ramovi",
      "dekorativni paneli",
    ],
    cta: "Pozovite nas",
  },
];

export const formServiceOptions = [
  "Molerski radovi",
  "Krečenje",
  "Priprema zidova",
  "Gletovanje i brušenje",
  "Dekorativne tehnike",
  "Sahara",
  "Spatulati",
  "Mermer / venecijanski efekat",
  "Ukrasne lajsne",
  "Dekorativni ramovi / paneli",
  "Nisam siguran, potreban mi je savet",
] as const;

export type ServiceOption = (typeof formServiceOptions)[number];
