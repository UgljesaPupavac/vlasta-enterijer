export type GalleryItem = {
  type: "image" | "placeholder";
  label: "Ilustracija" | "Primer stila" | "Prostor za fotografiju projekta";
  title: string;
  src?: string;
  alt?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    type: "image",
    label: "Ilustracija",
    title: "Topli zemljani tonovi",
    src: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80",
    alt: "Ilustracija — zid u toplim zemljanim tonovima sa dekorativnom teksturom",
  },
  {
    type: "image",
    label: "Primer stila",
    title: "Spatulati — polirana završna obrada",
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    alt: "Primer stila — polirana spatulati završna obrada na zidu",
  },
  {
    type: "image",
    label: "Ilustracija",
    title: "Mermer efekat — akcentni zid",
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    alt: "Ilustracija — akcentni zid sa imitacijom mermera",
  },
  {
    type: "image",
    label: "Primer stila",
    title: "Ukrasne lajsne i paneli",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Primer stila — enterijer sa dekorativnim panelima i lajsnama",
  },
  {
    type: "placeholder",
    label: "Prostor za fotografiju projekta",
    title: "Krečenje enterijera",
  },
  {
    type: "placeholder",
    label: "Prostor za fotografiju projekta",
    title: "Dekorativna tehnika",
  },
  {
    type: "placeholder",
    label: "Prostor za fotografiju projekta",
    title: "Ukrasne lajsne",
  },
  {
    type: "placeholder",
    label: "Prostor za fotografiju projekta",
    title: "Priprema zidova",
  },
];
