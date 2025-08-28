
import { StylingPrompt } from './types';

export const STYLING_PROMPTS: StylingPrompt[] = [
  {
    style: "Official",
    instruction: "From the provided image, regenerate the person's portrait as a professional headshot suitable for a LinkedIn profile. They should be wearing business casual attire (e.g., a blazer or a smart blouse). The background should be a soft, neutral, out-of-focus office or studio setting. Ensure the facial features, expression, and identity of the person are preserved accurately."
  },
  {
    style: "Formal Suit",
    instruction: "From the provided image, regenerate the person's portrait as a formal headshot. They should be wearing a sharp, well-fitted dark suit and tie (for men) or a professional equivalent (for women). The lighting should be bright and professional, as if in a photo studio. The background should be a clean, solid light gray or white. Ensure the facial features and identity of the person are preserved accurately."
  },
  {
    style: "Creative",
    instruction: "From the provided image, regenerate the person's portrait as a stylish but professional photo with a modern, creative look. The setting could be an interesting architectural space or a modern office with good lighting. The attire should be smart and fashionable. The overall mood should be confident and approachable. Ensure the facial features and identity of the person are preserved accurately."
  },
  {
    style: "Casual",
    instruction: "From the provided image, regenerate the person's portrait as a clean, casual, and friendly profile photo. They should be wearing a simple, well-fitting casual shirt or sweater. The background should be natural and slightly blurred, like an outdoor park or a cozy cafe setting. The lighting should be soft and natural. Ensure the facial features and identity of the person are preserved accurately."
  }
];

export const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png'];
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
