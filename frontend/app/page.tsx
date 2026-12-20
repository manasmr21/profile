import { ProfileCard } from "./components/profile-card";
import { profile } from "./profile";

export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-3 py-6 sm:p-8">
      <ProfileCard profile={profile} />
    </main>
  );
}
