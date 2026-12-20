import { useId } from "react";
import type { Profile } from "../profile";
import { ProfileAvatar } from "./profile-avatar";
import { ProfileFooter } from "./profile-footer";
import { ProfileHeader } from "./profile-header";
import { StatList } from "./stat-list";
import { Tabs } from "./tabs";
import { ThemeSwitch } from "./theme-controls";

export function ProfileCard({ profile }: { profile: Profile }) {
  const headingId = useId();
  const { name, role, level, experience, sprites, effects, tabs } = profile;

  return (
    <article aria-labelledby={headingId} className="profile-card relative w-full">
      <div className="card-bar flex min-h-14 items-center justify-between border-b-2 px-[5%] md:min-h-[max(3.5rem,5.3cqw)] md:px-[4%]">
        <p className="font-mono text-sm font-medium tracking-[0.05em] uppercase md:text-[2cqw]">
          Character status
        </p>
        <ThemeSwitch />
      </div>
      <div className="grid md:grid-cols-[32.2%_1fr]">
        <ProfileAvatar level={level} experience={experience} sprites={sprites} effects={effects} />
        <div className="min-w-0 px-[5%] py-5 md:py-[2.9cqw] md:pr-[4.3cqw] md:pl-[3.4cqw]">
          <ProfileHeader
            headingId={headingId}
            name={name}
            role={role}
            resume={profile.links.resume}
          />
          <Tabs
            label="Character details"
            className="mt-5 font-mono md:mt-[2.9cqw]"
            items={tabs.map(({ title, rows }) => ({
              title,
              content: <StatList rows={rows} />,
            }))}
          />
        </div>
      </div>
      <ProfileFooter profile={profile} />
    </article>
  );
}
