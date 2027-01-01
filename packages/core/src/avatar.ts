export interface AvatarProps {
  /** Address of the picture. Without it, `initials` are shown. */
  src?: string;
  /** Says who or what is shown. Set it to an empty string when the name stands next to it. */
  alt: string;
  /** Two letters at most, shown when there is no picture. */
  initials?: string;
  /** `fill` is as wide as its container. */
  size?: "small" | "medium" | "large" | "fill";
}

export const avatarClass = ({ size = "medium" }: Partial<AvatarProps>) =>
  `kd-avatar kd-avatar--${size}`;
