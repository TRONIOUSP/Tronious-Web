import { createSocialCard, socialImageSize } from "@/app/social-card";

export const alt = "TRONIOUS — Limits of Perception";
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialCard();
}
