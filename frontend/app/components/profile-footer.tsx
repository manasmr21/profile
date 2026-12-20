import { RecruitModal } from "./recruit-modal";
import { invitationsEnabled } from "../invitations";
import type { Profile } from "../profile";
import { CharacterSprite } from "./profile-avatar";

export function ProfileFooter({ profile }: { profile: Profile }) {
  return (
    <footer className="card-bar flex justify-center gap-[3cqw] border-t-2 px-[4%] py-3 font-mono text-[clamp(0.8125rem,4cqw,1rem)] font-medium md:gap-[4.7cqw] md:py-[1.6cqw] md:text-[max(1rem,2cqw)]">
      <a className="profile-link" href={profile.links.portfolio} target="_blank" rel="noopener noreferrer">
        View portfolio
      </a>
      {invitationsEnabled ? (
        <RecruitModal playerName={profile.name} level={profile.level}>
          <CharacterSprite sprites={profile.sprites} />
        </RecruitModal>
      ) : (
        <a
          className="profile-link"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.links.email)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Recruit player
        </a>
      )}
    </footer>
  );
}
