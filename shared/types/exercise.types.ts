export interface Exercise {
  _id: string;
  name: string;
  muscleGroupe: string; // field name as defined in DB schema
  description?: string;
  image?: string; // ancienne clé d'image embarquée, plus utilisée par l'app
  imageUrl?: string; // URL Cloudinary, change à chaque remplacement du GIF
  /** Augmentation de charge conseillée après le dernier palier, en kg. */
  weightStep?: number;
  movement?: string; // groupe d'exercices similaires, ex. "developpe-couche"
}
