import type { CSSProperties } from "react";
import { preload } from "react-dom";
import type { Profile } from "../profile";
import { Equipment } from "./equipment";
import { AvatarStage } from "./avatar-stage";

type ProfileAvatarProps = Pick<Profile, "level" | "experience" | "sprites" | "effects">;

export function CharacterSprite({ sprites }: Pick<Profile, "sprites">) {
  preload(sprites.light, { as: "image" });
  preload(sprites.dark, { as: "image" });

  const spriteStyles = {
    "--light-sprite": `url("${sprites.light}")`,
    "--dark-sprite": `url("${sprites.dark}")`,
  } as CSSProperties;

  return (
    <div className="avatar" style={spriteStyles} aria-hidden="true">
      <div className="sprite-window light-only" />
      <div className="sprite-window dark-only" />
    </div>
  );
}

export function ProfileAvatar({ level, experience, sprites, effects }: ProfileAvatarProps) {
  return (
    <figure className="profile-avatar relative grid grid-cols-[38%_1fr] items-center border-b-2 py-4 md:flex md:flex-col md:justify-center md:border-r-2 md:border-b-0 md:py-[1.85cqw]">
      <AvatarStage>
        <CharacterSprite sprites={sprites} />
      </AvatarStage>
      <figcaption className="text-center md:mt-[1.3cqw]">
        <p className="text-2xl leading-tight font-extrabold md:text-[2.9cqw]">
          LVL {level}
        </p>
        <p className="profile-experience mt-1 font-mono text-[clamp(0.6875rem,3.4cqw,0.875rem)] md:mt-[0.25cqw] md:text-[max(0.75rem,1.55cqw)]">
          {experience} of experience
        </p>
        <p className="mt-1 grid font-mono text-xs font-medium md:mt-[0.55cqw] md:text-[max(0.8125rem,1.65cqw)]">
          <span className="light-only flex items-center justify-center gap-2 [grid-area:1/1]" title={effects.light}>
            <svg width="1.1em" height="1.1em" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <circle cx="12" cy="12" r="6" />
              <path stroke="currentColor" strokeWidth="2" d="M12 0v4m0 16v4M0 12h4m16 0h4M4 4l2.4 2.4M17.6 17.6 20 20M4 20l2.4-2.4M17.6 6.4 20 4" />
            </svg>
            Light: -10% Focus
          </span>
          <span className="dark-only flex items-center justify-center gap-2 [grid-area:1/1]" title="Night Owl: +20% Focus">
            <svg width="1.1em" height="1.1em" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M22 14A10.2 10.2 0 0 1 10 2a10.2 10.2 0 1 0 12 12Z" />
            </svg>
            {effects.dark}
          </span>
        </p>
        <Equipment />
      </figcaption>
    </figure>
  );
}
