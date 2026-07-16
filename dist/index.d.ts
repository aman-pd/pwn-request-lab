export interface SlugOptions {
  separator?: string;
  lower?: boolean;
  strict?: boolean;
  maxLength?: number;
}
declare function slugify(input: string, options?: SlugOptions): string;
declare namespace slugify {
  function transliterate(input: string): string;
}
export = slugify;
