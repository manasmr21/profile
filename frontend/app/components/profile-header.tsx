type ProfileHeaderProps = {
  headingId: string;
  name: string;
  role: string;
  resume: string;
};

export function ProfileHeader({ headingId, name, role, resume }: ProfileHeaderProps) {
  return (
    <header>
      <div className="flex items-center gap-1 md:gap-3">
        <h1
          id={headingId}
          className="text-[clamp(1.35rem,calc(9cqw-5px),2.25rem)] leading-[1.12] font-extrabold tracking-[-0.035em] md:text-[4.45cqw] md:tracking-[-0.015em]"
        >
          {name}
        </h1>
        <a
          href={resume}
          download
          aria-label="Download résumé (PDF)"
          title="Download résumé (PDF)"
          className="grid size-11 shrink-0 place-items-center rounded-md opacity-80 hover:bg-current/10 hover:opacity-100"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 md:size-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 2h9l5 5v15H5zM14 2v6h5M12 10v7m-3-3 3 3 3-3M9 19h6" />
          </svg>
        </a>
      </div>
      <p className="profile-role mt-1 text-[clamp(1rem,4.8cqw,1.35rem)] leading-tight md:text-[2.55cqw]">
        {role}
      </p>
    </header>
  );
}
