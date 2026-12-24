import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, GitCommitHorizontal, Users } from 'lucide-react';

interface GitHubStats {
  public_repos: number;
  followers: number;
  following: number;
}

export function GitHubActivityCard() {
  const [stats, setStats] = useState<GitHubStats>({
    public_repos: 6,
    followers: 0,
    following: 0,
  });

  useEffect(() => {
    let active = true;
    fetch('https://api.github.com/users/sanjanagudwar-design')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setStats({
            public_repos: data.public_repos,
            followers: data.followers ?? 0,
            following: data.following ?? 0,
          });
        }
      })
      .catch(() => {
        // Keep graceful defaults when offline or rate-limited
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D2626] text-[#5CE1B8]">
              <FolderGit2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0D2626]">
                Live GitHub Activity
              </h3>
              <p className="font-mono text-xs text-slate-500">@sanjanagudwar-design</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5F1] px-3.5 py-1.5 text-xs font-bold text-[#0D2626]">
              <GitCommitHorizontal className="h-3.5 w-3.5 text-emerald-700" />
              {stats.public_repos} Public Repos
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F8F8] px-3.5 py-1.5 text-xs font-bold text-[#0D2626]">
              <Users className="h-3.5 w-3.5 text-emerald-700" />
              {stats.followers} Followers
            </span>
            <a
              href="https://github.com/sanjanagudwar-design"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#0D2626] px-4 py-1.5 text-xs font-bold text-[#5CE1B8] transition-colors hover:bg-[#134E4A]"
            >
              View Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto pb-1">
          <img
            src="https://ghchart.rshah.org/0D2626/sanjanagudwar-design"
            alt="GitHub contribution chart for sanjanagudwar-design"
            loading="lazy"
            className="mx-auto min-w-[680px] rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
