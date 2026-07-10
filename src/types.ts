export interface Weaver {
  name: string;
  age: number;
  village: string;
  experience: number;
  bio: string;
}

export interface Origin {
  locationName: string;
  latitude: number;
  longitude: number;
  history: string;
}

export interface Specifications {
  material: string;
  technique: string;
  timeTaken: string;
  warpWeft: string;
}

export interface Certifications {
  giTagNumber: string;
  handloomMark: string;
  silkMark: string;
}

export interface Sustainability {
  carbonFootprint: string;
  dyesUsed: string;
  artisanEarning: string;
}

export interface ProductPassport {
  productId: string;
  productName: string;
  weaver: Weaver;
  origin: Origin;
  specifications: Specifications;
  certifications: Certifications;
  sustainability: Sustainability;
  story: string;
  blockchainHash: string;
}

export interface PredefinedProduct {
  id: string;
  name: string;
  weaveType: string;
  material: string;
  region: string;
  image: string;
  tagline: string;
  passport: ProductPassport;
}
