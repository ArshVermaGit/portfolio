import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { startLenis, stopLenis } from '../../utils/lenis';
import { GitPullRequest, CircleDot, Star, GitFork, BookOpen, MapPin, Calendar, Users, Trophy, X, ChevronLeft, ChevronRight, Activity, UserCheck, Code, GitCommit, Flame, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageWithFallback from '../common/ImageWithFallback';

const badgesList = [
  { name: "Pull Shark", file: "pull-shark-default-498c279a747d.png" },
  { name: "Pair Extraordinaire", file: "pair-extraordinaire-default-579438a20e01.png" },
  { name: "Starstruck", file: "starstruck-default--light-a594e2a027e0.png" },
  { name: "Public Sponsor", file: "public-sponsor-default-9fa68986b057.png" },
  { name: "Galaxy Brain", file: "galaxy-brain-default-847262c21056.png" },
  { name: "YOLO", file: "yolo-default-be0bbff04951.png" },
  { name: "Quickdraw", file: "quickdraw-default--light-8f798b35341a.png" }
];

interface ContributionDay {
  contributionCount: number;
  date: string;
}

interface Week {
  contributionDays: ContributionDay[];
}

interface Repo {
  name: string;
  stargazerCount: number;
  forkCount: number;
  description: string;
  url: string;
  primaryLanguage: { name: string; color: string } | null;
}

interface ActivityItem {
  title: string;
  url: string;
  createdAt: string;
  state: string;
}

interface GithubData {
  profile: {
    avatarUrl: string;
    name: string;
    login: string;
    bio: string;
    location: string;
    createdAt: string;
    followers: number;
    following: number;
  };
  stats: {
    totalRepos: number;
    totalContributions: number;
    currentStreak: number;
    totalActiveDays: number;
    totalStars: number;
    totalForks: number;
  };
  topLanguages: { name: string; color: string; count: number }[];
  calendar: Week[];
  repos: Repo[];
  recentPRs: ActivityItem[];
  recentIssues: ActivityItem[];
}

function getHeatmapColor(count: number) {
  if (count === 0) return 'bg-[#ebedf0]'; 
  if (count <= 3) return 'bg-[#9be9a8]';  
  if (count <= 6) return 'bg-[#40c463]';  
  if (count <= 9) return 'bg-[#30a14e]';  
  return 'bg-[#216e39]';                  
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring" as const, bounce: 0.2 } }
};

export default function GithubSection() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBadgeIndex, setSelectedBadgeIndex] = useState<number | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBadgeIndex(null);
      if (e.key === 'ArrowRight') setSelectedBadgeIndex(prev => prev === null ? null : (prev === badgesList.length - 1 ? 0 : prev + 1));
      if (e.key === 'ArrowLeft') setSelectedBadgeIndex(prev => prev === null ? null : (prev === 0 ? badgesList.length - 1 : prev - 1));
    };
    if (selectedBadgeIndex !== null) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; stopLenis();
    } else {
      document.body.style.overflow = 'auto'; startLenis();
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto'; startLenis();
    };
  }, [selectedBadgeIndex]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/github');
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Failed to fetch data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <section id="github" className="isolate overflow-hidden relative py-32 px-6 bg-transparent text-[#111111]">
        <div className="max-w-[1280px] mx-auto">
          {/* Header Skeleton */}
          <div className="flex flex-col items-center justify-center text-center mb-16">
            <div className="w-12 h-12 md:w-20 md:h-20 skeleton-bone-circle mb-6 skeleton-fade-in" style={{ animationDelay: '0s' }}></div>
            <div className="w-48 h-12 skeleton-bone mb-6 skeleton-fade-in" style={{ animationDelay: '0.05s' }}></div>
            <div className="w-64 h-6 skeleton-bone skeleton-fade-in" style={{ animationDelay: '0.1s' }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column */}
            <div className="lg:col-span-4 flex flex-col gap-10">
              {/* Profile Card Skeleton */}
              <div className="glassCard rounded-[2rem] p-10 shadow-sm text-center flex flex-col items-center skeleton-fade-in" style={{ animationDelay: '0.15s' }}>
                <div className="w-36 h-36 rounded-full skeleton-bone-circle mb-6 skeleton-delay-1"></div>
                <div className="w-40 h-8 skeleton-bone mb-2 skeleton-delay-2"></div>
                <div className="w-32 h-5 skeleton-bone mb-8 skeleton-delay-2"></div>
                <div className="w-48 h-12 skeleton-bone rounded-xl mb-10 skeleton-delay-3"></div>
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="w-32 h-4 skeleton-bone skeleton-delay-3"></div>
                  <div className="w-40 h-4 skeleton-bone skeleton-delay-4"></div>
                  <div className="mt-4 w-full h-12 skeleton-bone-dark rounded-xl skeleton-delay-4"></div>
                </div>
              </div>

              {/* Followers / Following Skeleton */}
              <div className="glassCard rounded-[2rem] py-6 px-8 shadow-sm flex justify-around items-center skeleton-fade-in" style={{ animationDelay: '0.25s' }}>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-10 skeleton-bone skeleton-delay-2"></div>
                  <div className="w-20 h-3 skeleton-bone skeleton-delay-3"></div>
                </div>
                <div className="w-[1px] h-12 bg-[#eee]/40"></div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-10 skeleton-bone skeleton-delay-3"></div>
                  <div className="w-20 h-3 skeleton-bone skeleton-delay-4"></div>
                </div>
              </div>

              {/* Top Languages Skeleton */}
              <div className="glassCard rounded-[2rem] p-8 shadow-sm skeleton-fade-in" style={{ animationDelay: '0.35s' }}>
                <div className="w-40 h-6 skeleton-bone mb-6 skeleton-delay-2"></div>
                <div className="flex flex-wrap gap-3">
                  <div className="w-20 h-8 skeleton-bone-circle skeleton-delay-3"></div>
                  <div className="w-24 h-8 skeleton-bone-circle skeleton-delay-4"></div>
                  <div className="w-16 h-8 skeleton-bone-circle skeleton-delay-5"></div>
                  <div className="w-28 h-8 skeleton-bone-circle skeleton-delay-6"></div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              {/* Stats Grid Skeleton */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="glassCard rounded-[2rem] p-4 md:p-8 flex flex-col justify-center items-center text-center skeleton-fade-in" style={{ animationDelay: `${0.15 + i * 0.08}s` }}>
                    <div className={`w-24 h-3 skeleton-bone mb-3 skeleton-delay-${i}`}></div>
                    <div className={`w-16 h-10 skeleton-bone skeleton-delay-${Math.min(i + 1, 7)}`}></div>
                  </div>
                ))}
              </div>

              {/* Heatmap Skeleton */}
              <div className="glassCard rounded-[2rem] p-8 shadow-sm h-64 flex flex-col justify-between skeleton-fade-in" style={{ animationDelay: '0.45s' }}>
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <div className="w-48 h-6 skeleton-bone mb-2 skeleton-delay-1"></div>
                    <div className="w-32 h-4 skeleton-bone skeleton-delay-2"></div>
                  </div>
                  <div className="w-48 h-4 skeleton-bone skeleton-delay-3"></div>
                </div>
                <div className="flex-1 w-full skeleton-bone rounded-lg opacity-60 skeleton-delay-4"></div>
              </div>

              {/* Bottom Row Skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Repos Skeleton */}
                <div className="flex flex-col gap-5 skeleton-fade-in" style={{ animationDelay: '0.55s' }}>
                  <div className="w-32 h-6 skeleton-bone skeleton-delay-1"></div>
                  {[1, 2].map((i) => (
                    <div key={i} className="glassCard rounded-3xl p-6 h-[148px] flex flex-col justify-between">
                      <div>
                        <div className={`w-48 h-6 skeleton-bone mb-3 skeleton-delay-${i}`}></div>
                        <div className={`w-full h-4 skeleton-bone mb-1 skeleton-delay-${i + 1}`}></div>
                        <div className={`w-3/4 h-4 skeleton-bone skeleton-delay-${Math.min(i + 2, 7)}`}></div>
                      </div>
                      <div className={`w-32 h-4 skeleton-bone skeleton-delay-${Math.min(i + 2, 7)}`}></div>
                    </div>
                  ))}
                </div>

                {/* Activity Skeleton */}
                <div className="flex flex-col gap-5 skeleton-fade-in" style={{ animationDelay: '0.65s' }}>
                  <div className="w-40 h-6 skeleton-bone skeleton-delay-1"></div>
                  <div className="flex flex-col gap-5 flex-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="glassCard rounded-3xl p-6 h-[100px] flex items-start gap-4">
                        <div className={`w-6 h-6 skeleton-bone-circle shrink-0 skeleton-delay-${i}`}></div>
                        <div className="flex flex-col gap-2 w-full">
                          <div className={`w-full h-4 skeleton-bone skeleton-delay-${i + 1}`}></div>
                          <div className={`w-3/4 h-4 skeleton-bone skeleton-delay-${Math.min(i + 2, 7)}`}></div>
                          <div className={`w-24 h-3 skeleton-bone mt-1 skeleton-delay-${Math.min(i + 3, 7)}`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Achievements Skeleton */}
          <div className="glassCard rounded-[2rem] p-8 shadow-sm mt-10 skeleton-fade-in" style={{ animationDelay: '0.75s' }}>
            <div className="w-40 h-6 skeleton-bone mb-8 mx-auto md:mx-0 skeleton-delay-1"></div>
            <div className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-evenly w-full">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className={`skeleton-bone p-3 rounded-2xl w-[90px] h-[90px] md:w-[106px] md:h-[106px] skeleton-delay-${i}`}></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section id="github" className="isolate py-32 px-6 bg-transparent text-[#111111] relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
            className="text-5xl md:text-8xl font-black tracking-tighter mb-16 text-[#111111] flex flex-col items-center justify-center text-center"
          >
            <div className="flex items-center justify-center gap-4 md:gap-6">
              <ImageWithFallback src="https://skillicons.dev/icons?i=github" alt="GitHub" fallbackVariant="icon" className="w-12 h-12 md:w-20 md:h-20 drop-shadow-sm transform rotate-3" />
              GitHub
            </div>
            <span className="text-xl md:text-2xl text-[#888888] font-medium tracking-tight mt-6">My daily contribution graph.</span>
          </motion.h2>

          <div className="w-full max-w-3xl mx-auto mt-10">
             <div className="glassCard rounded-[3rem] p-10 md:p-16 text-center flex flex-col items-center shadow-lg border border-red-100/50 bg-white/50 backdrop-blur-xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-red-50/40 to-pink-50/40 -z-10 group-hover:scale-105 transition-transform duration-700"></div>
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-red-500 border border-red-100">
                  <X size={40} strokeWidth={2.5} />
               </div>
               <h3 className="text-3xl md:text-4xl font-black text-[#111] tracking-tight mb-4">API Limit Reached</h3>
               <p className="text-lg md:text-xl text-[#666] font-medium mb-10 max-w-lg leading-relaxed">
                 Looks like the GitHub API limit has been reached. You can still check out all my open-source contributions directly on my profile!
               </p>
               <a href="https://github.com/ArshVermaGit" target="_blank" rel="noreferrer" className="px-8 py-4 bg-[#111] text-white rounded-2xl font-bold hover:bg-black transition-all hover:shadow-xl hover:-translate-y-1 flex items-center gap-3 text-lg">
                 View GitHub Profile <ExternalLink size={20} />
               </a>
             </div>
          </div>
        </div>
      </section>
    );
  }

  const startDate = new Date(data.profile.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

  return (
    <section id="github" className="isolate overflow-hidden relative py-32 px-6 bg-transparent text-[#111111]">

      
      <div className="max-w-[1280px] mx-auto">
        <motion.h2 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, scale: 0.95, y: 30 },
            visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
          }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-16 text-[#111111] flex flex-col items-center justify-center text-center"
        >
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <ImageWithFallback src="https://skillicons.dev/icons?i=github" alt="GitHub" fallbackVariant="icon" className="w-12 h-12 md:w-20 md:h-20 drop-shadow-sm transform rotate-3" />
            GitHub
          </div>
          <span className="text-xl md:text-2xl text-[#888888] font-medium tracking-tight mt-6">My daily contribution graph.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            
            {/* Profile Card */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
              className="glassCard  rounded-[2rem] p-10 shadow-sm hover:shadow-xl transition-all duration-500 text-center flex flex-col items-center"
              whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }}
            >
              <ImageWithFallback 
                src={data.profile.avatarUrl || "https://github.com/ArshVermaGit.png"} 
                alt={data.profile.name || data.profile.login} 
                fallbackVariant="logo"
                fallbackClassName="w-36 h-36 rounded-full mb-6 border border-gray-200"
                className="w-36 h-36 rounded-full mb-6 filter grayscale border border-gray-200"
              />
              <h3 className="text-[2rem] font-bold tracking-tight mb-1">{data.profile.name || data.profile.login}</h3>
              <p className="text-xl text-[#888888] font-medium tracking-tight mb-8">@{data.profile.login}</p>
              
              <p className="text-[#666666] leading-relaxed mb-10 max-w-[280px] font-medium whitespace-pre-line">
                {data.profile.bio || "Building. Shipping. Contributing.\nLearning. Repeating."}
              </p>

              <div className="flex flex-col items-center gap-4 text-[15px] text-[#888888] font-medium w-full">
                {data.profile.location && (
                  <div className="flex items-center gap-2">
                    <MapPin size={18} /> {data.profile.location}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar size={18} /> Joined {startDate}
                </div>
                
                <a 
                  href={`https://github.com/${data.profile.login}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 w-full py-3.5 bg-[#111111] text-white rounded-xl font-bold tracking-tight hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
                >
                  View GitHub Profile
                </a>
              </div>
            </motion.div>

            {/* Followers / Following */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
              className="glassCard  rounded-[2rem] py-6 px-8 shadow-sm hover:shadow-xl transition-all duration-500 flex justify-around items-center"
              whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-4xl font-black tracking-tighter text-[#111111]">{data.profile.followers}</span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#888888] flex items-center gap-1.5"><Users size={14} /> Followers</span>
              </div>
              <div className="w-[1px] h-12 bg-[#eeeeee]"></div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-4xl font-black tracking-tighter text-[#111111]">{data.profile.following}</span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#888888] flex items-center gap-1.5"><UserCheck size={14} /> Following</span>
              </div>
            </motion.div>

            {/* Top Languages */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
              className="glassCard  rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500"
              whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }}
            >
              <h4 className="text-lg font-bold tracking-tight mb-6 flex items-center gap-2"><Code size={20} /> Top Languages</h4>
              <div className="flex flex-wrap gap-3">
                {data.topLanguages.map((lang, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-[#f5f5f5] rounded-full text-sm font-semibold border border-[#eeeeee] hover:bg-[#ececec] transition-colors">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }}></span>
                    {lang.name}
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Stats, Heatmap, Repos, Activity */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            
            {/* Top Stats Grid */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { label: 'CONTRIBUTIONS', value: data.stats.totalContributions, icon: <GitCommit size={14} /> },
                { label: 'TOTAL STARS', value: data.stats.totalStars, icon: <Star size={14} /> },
                { label: 'TOTAL FORKS', value: data.stats.totalForks, icon: <GitFork size={14} /> },
                { label: 'TOTAL ACTIVE DAYS', value: `${data.stats.totalActiveDays} Days`, icon: <Flame size={14} /> },
              ].map((stat, idx) => (
                <motion.div key={idx} whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }} className="glassCard  rounded-[2rem] p-4 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-center items-center text-center">
                  <p className="text-[10px] md:text-[11px] text-[#888888] font-bold uppercase tracking-widest mb-2 md:mb-3 flex items-center gap-1.5 justify-center">{stat.icon} {stat.label}</p>
                  <p className="text-3xl md:text-5xl font-black tracking-tighter text-[#111111]">{stat.value}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Heatmap */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
              className="glassCard  rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] overflow-x-auto relative"
              whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }}
            >
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tight flex items-center gap-2"><Activity size={20} /> Historical Heatmap</h3>
                  <p className="text-sm font-medium text-[#888888] mt-1">Last 12 months</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#888888]">
                  <span className="mr-1">Less</span>
                  <div className="w-3 h-3 rounded-sm bg-[#ebedf0]"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#9be9a8]"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#40c463]"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#30a14e]"></div>
                  <div className="w-3 h-3 rounded-sm bg-[#216e39]"></div>
                  <span className="ml-1">More</span>
                </div>
              </div>

            <div className="flex-1 w-full overflow-hidden flex items-center justify-end">
              <div className="flex gap-[2px] sm:gap-[3px] lg:gap-[4px]">
                {data.calendar.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[2px] sm:gap-[3px] lg:gap-[4px]">
                    {week.contributionDays.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.contributionCount} contributions on ${day.date}`}
                        className={`w-[6px] h-[6px] sm:w-[8px] sm:h-[8px] md:w-[10px] md:h-[10px] xl:w-3 xl:h-3 rounded-[1px] md:rounded-[2px] ${getHeatmapColor(day.contributionCount)} hover:ring-1 ring-[#111] transition-all cursor-pointer`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            </motion.div>

            {/* Bottom Row: 2 Repos + Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              
              {/* Top 2 Repositories */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
                className="flex flex-col gap-5"
              >
                <h3 className="text-xl font-bold tracking-tight flex items-center gap-2 px-1">
                  <BookOpen size={20} /> Top Repos
                </h3>
                {data.repos.slice(0, 2).map((repo, idx) => (
                  <a 
                    key={idx} 
                    href={repo.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 glassCard  rounded-3xl p-6 shadow-sm    hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="text-lg font-bold tracking-tight mb-2 group-hover:underline flex items-center gap-2">
                        {repo.name}
                      </h4>
                      <p className="text-sm text-[#666666] line-clamp-2 mb-4 leading-relaxed">
                        {repo.description || "No description provided."}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-[#888888]">
                      {repo.primaryLanguage && (
                         <div className="flex items-center gap-1.5">
                           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: repo.primaryLanguage.color }}></span>
                           {repo.primaryLanguage.name}
                         </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Star size={14} /> {repo.stargazerCount}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <GitFork size={14} /> {repo.forkCount}
                      </div>
                    </div>
                  </a>
                ))}
              </motion.div>

              {/* Recent Merged/Closed Activity */}
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
                className="flex flex-col gap-5"
              >
                <h3 className="text-xl font-bold tracking-tight flex items-center gap-2 px-1">
                  <GitPullRequest size={20} /> Recent Activity
                </h3>
                <div className="flex flex-col gap-5 flex-1">
                  {[...data.recentPRs.map((pr) => ({...pr, type: 'pr' as const})), ...data.recentIssues.map((issue) => ({...issue, type: 'issue' as const}))]
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                    .slice(0, 3)
                    .map((item, idx) => (
                      <a 
                        key={idx} 
                        href={item.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="glassCard rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group flex items-start gap-4 flex-1"
                      >
                        {item.type === 'pr' ? (
                          <GitPullRequest size={20} className="text-[#a64aff] shrink-0 mt-1" strokeWidth={2} />
                        ) : (
                          <CircleDot size={20} className="text-[#a64aff] shrink-0 mt-1" strokeWidth={2} />
                        )}
                        <div className="flex flex-col gap-1.5">
                          <p className="text-[15px] font-bold text-[#111] leading-snug group-hover:text-[#a64aff] transition-colors line-clamp-2">{item.title}</p>
                          <p className="text-[13px] font-bold text-[#888]">{item.type === 'pr' ? 'Merged PR' : 'Closed Issue'} • {new Date(item.createdAt).toLocaleDateString('en-GB')}</p>
                        </div>
                      </a>
                    ))}
                </div>
              </motion.div>

            </div>
          </div>

        </div>

        {/* Achievements */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={cardVariants}
          className="glassCard rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-500 mt-10"
          whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", bounce: 0.5 } }}
        >
          <h3 className="text-xl font-bold tracking-tight mb-8 flex items-center justify-center md:justify-start gap-2">
            <Trophy size={20} className="text-[#111111]" /> Achievements
          </h3>
          <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-center md:justify-evenly w-full">
            {badgesList.map((badge, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedBadgeIndex(idx)}
                className="relative group bg-white/50 border border-[#eaeaea] p-3 rounded-2xl hover:bg-white hover:border-[#ddd] transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <ImageWithFallback 
                  src={`/Github/${badge.file}`} 
                  alt={badge.name} 
                  fallbackVariant="logo"
                  fallbackClassName="w-16 h-16 md:w-20 md:h-20"
                  className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Badge Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedBadgeIndex !== null && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#111111]/80 backdrop-blur-md p-4 overscroll-none"
            >
              {selectedBadgeIndex !== null && selectedBadgeIndex > 0 && (
                <div className="absolute inset-y-0 left-2 md:left-6 flex items-center z-[10000] pointer-events-none">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBadgeIndex(prev => prev === null ? null : (prev === 0 ? prev : prev - 1));
                    }}
                    className="pointer-events-auto p-2 md:p-3 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-full transition-all hover:scale-110 shadow-lg border border-white/10"
                  >
                    <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
                  </button>
                </div>
              )}

              {selectedBadgeIndex !== null && selectedBadgeIndex < badgesList.length - 1 && (
                <div className="absolute inset-y-0 right-2 md:right-6 flex items-center z-[10000] pointer-events-none">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBadgeIndex(prev => prev === null ? null : (prev === badgesList.length - 1 ? prev : prev + 1));
                    }}
                    className="pointer-events-auto p-2 md:p-3 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-full transition-all hover:scale-110 shadow-lg border border-white/10"
                  >
                    <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                  </button>
                </div>
              )}

              <motion.div 
                key={selectedBadgeIndex} // Ensure animation triggers on index change
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.3 }}
                className="relative bg-white rounded-[2rem] max-w-[90vw] md:max-w-sm w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedBadgeIndex(null)}
                  className="absolute top-3 right-3 md:top-4 md:right-4 w-10 h-10 md:w-10 md:h-10 bg-[#f4f4f5] hover:bg-[#e4e4e7] text-black rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-sm border border-[#e4e4e7] z-[10000]"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>

                <div data-lenis-prevent="true" className="w-full h-full p-8 md:p-10 overflow-y-auto overscroll-contain no-scrollbar flex flex-col items-center">
                  <ImageWithFallback 
                    src={`/Github/${badgesList[selectedBadgeIndex].file}`} 
                    alt={badgesList[selectedBadgeIndex].name} 
                    fallbackVariant="media"
                    fallbackClassName="w-32 h-32 md:w-48 md:h-48 min-h-0 mb-4 md:mb-6"
                    className="w-32 h-32 md:w-48 md:h-48 object-contain mb-4 md:mb-6 drop-shadow-xl"
                  />
                  <h3 className="text-xl md:text-2xl font-black tracking-tight text-[#111] text-center">{badgesList[selectedBadgeIndex].name}</h3>
                </div>
                
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  );
}
