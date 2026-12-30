import VueIcon from '../assets/icons/vuedotjs.svg';
import PhpIcon from '../assets/icons/php.svg';
import LaravelIcon from '../assets/icons/laravel.svg';
import CodeIgniterIcon from '../assets/icons/codeigniter.svg';
import JQueryIcon from '../assets/icons/jquery.svg';
import PostgresIcon from '../assets/icons/postgresql.svg';
import GsapIcon from '../assets/icons/gsap.svg';
import SwiperIcon from '../assets/icons/swiper.svg';
import DockerIcon from '../assets/icons/docker.svg';
import NodeIcon from '../assets/icons/nodedotjs.svg';
import YarnIcon from '../assets/icons/yarn.svg';
import ClaudeIcon from '../assets/icons/claude.svg';
import GeminiIcon from '../assets/icons/googlegemini.svg';
import EChartsIcon from '../assets/icons/apacheecharts.svg';
import GoogleIcon from '../assets/icons/google.svg';
import BootstrapIcon from '../assets/icons/bootstrap.svg';
import ActionsIcon from '../assets/icons/githubactions.svg';
import GitHubIcon from '../assets/icons/github.svg';
import GitIcon from '../assets/icons/git.svg';
import SassIcon from '../assets/icons/sass.svg';
import JavaScriptIcon from '../assets/icons/javascript.svg';
import HtmlIcon from '../assets/icons/html5.svg';
import CssIcon from '../assets/icons/css.svg';
import TypeScriptIcon from '../assets/icons/typescript.svg';
import AstroIcon from '../assets/icons/astro.svg';
import FfmpegIcon from '../assets/icons/ffmpeg.svg';

export const profile = {
  brand: 'Frosttail',
  name: 'Chanwut',
  handle: '@frosttail',
  role: 'Full-stack developer · Frontend engineering',
  github: 'https://github.com/frosttail',
  linkedin: 'https://www.linkedin.com/in/chanwut-thongfueang/',
  email: 'chanwut.tf@gmail.com',
  bio: 'I build responsive interfaces, connect them to content systems, and use AI to make repeatable work easier to run and review.',
} as const;

export const navigation = [
  { label: 'Work', id: 'work' },
  { label: 'Playground', id: 'lab' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
] as const;

export const expertise = [
  {
    title: 'Frontend engineering',
    description:
      'Responsive layouts, reusable components, and interactions that work with a keyboard or a touch screen.',
  },
  {
    title: 'CMS & backend integration',
    description: 'Connecting structured content to the templates and components that display it.',
  },
  {
    title: 'AI-assisted development',
    description:
      'Using Codex to iterate on implementation and review, with explicit checks before shipping.',
  },
] as const;

export const projects = {
  survivors: {
    title: 'Dev Survivors',
    type: 'AI-assisted game development · Thai',
    problem: 'Coordinate combat, pixel art, and game balance across four playable heroes.',
    description:
      'I directed AI agents on focused tasks and checked their changes with 165 automated tests and browser playthroughs.',
    role: 'Game direction, AI agent coordination, and development',
    stack: ['Phaser', 'TypeScript', 'Codex', 'GitHub Actions'],
    url: 'https://frosttail.github.io/dev-survivors-play/',
    action: 'Play game',
    caseStudy: '/work/dev-survivors/',
  },
  video: {
    title: 'Video Workflow',
    type: 'Interactive guide · Thai',
    description:
      'A hands-on guide from script to final edit, with playable audio, a line-by-line cue exercise, and copyable commands.',
    problem: 'A timed edit involves coordinating the script, voice, and visual cues.',
    role: 'Solo creator and developer',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://frosttail.github.io/video-workflow/',
    action: 'Open the guide',
    source: 'https://github.com/frosttail/video-workflow',
  },
  portfolio: {
    title: 'Frosttail Portfolio',
    type: 'Personal website',
    description:
      'A static portfolio with reusable Astro components, a cinematic hero and interactive frontend demos, and a GitHub Actions workflow for GitHub Pages.',
    problem:
      'Make personal work, technical decisions, and interactive examples easy to explore in one place.',
    role: 'Owner and creative direction',
    stack: ['Astro', 'TypeScript', 'GitHub Actions'],
    url: 'https://github.com/frosttail/frosttail.github.io',
    action: 'View the repository',
  },
} as const;

export const experience = [
  {
    title: 'Full-Stack Web Developer',
    employer: 'Optiwise Company Limited',
    start: { date: '2022-07', label: 'Jul 2022' },
    end: undefined,
    highlights: [
      'Build responsive production websites and reusable, multilingual Vue components with GSAP animation.',
      'Develop Laravel routes, controllers, and CMS modules for news and events.',
      'Assess technical feasibility with design and project teams, then carry work through QA, launch, and production support.',
    ],
  },
  {
    title: 'Web Developer Intern',
    employer: 'Ekaphap Inter Electric Limited',
    start: { date: '2018-01', label: 'Jan 2018' },
    end: { date: '2018-04', label: 'Apr 2018' },
    highlights: [
      'Built a partner management system with CodeIgniter 3, PHP, Bootstrap, and JavaScript.',
      'Assisted with IT support and basic system maintenance.',
    ],
  },
] as const;

export const skillGroups = [
  {
    title: 'Frontend',
    tools: [
      { label: 'HTML', icon: HtmlIcon },
      { label: 'CSS', icon: CssIcon },
      { label: 'JavaScript', icon: JavaScriptIcon },
      { label: 'SCSS', icon: SassIcon },
      { label: 'Bootstrap', icon: BootstrapIcon },
      { label: 'TypeScript', icon: TypeScriptIcon },
      { label: 'Astro', icon: AstroIcon },
      { label: 'Vue.js', icon: VueIcon },
      { label: 'jQuery', icon: JQueryIcon },
    ],
  },
  {
    title: 'Backend & content',
    tools: [
      { label: 'PHP', icon: PhpIcon },
      { label: 'Laravel', icon: LaravelIcon },
      { label: 'CodeIgniter', icon: CodeIgniterIcon },
      { label: 'PostgreSQL', icon: PostgresIcon },
      { label: 'CMS integration' },
      { label: 'API design' },
    ],
  },
  {
    title: 'Interaction & design systems',
    tools: [
      { label: 'GSAP', icon: GsapIcon },
      { label: 'Swiper', icon: SwiperIcon },
      { label: 'Apache ECharts', icon: EChartsIcon },
      { label: 'Responsive UI' },
      { label: 'BEM' },
      { label: 'Design systems' },
    ],
  },
  {
    title: 'Development & delivery',
    tools: [
      { label: 'Git', icon: GitIcon },
      { label: 'GitHub', icon: GitHubIcon },
      { label: 'GitHub Actions', icon: ActionsIcon },
      { label: 'GitHub Pages', icon: GitHubIcon },
      { label: 'Docker', icon: DockerIcon },
      { label: 'Node.js', icon: NodeIcon },
      { label: 'Yarn', icon: YarnIcon },
    ],
  },
  {
    title: 'AI & media workflows',
    tools: [
      { label: 'Codex' },
      { label: 'ChatGPT' },
      { label: 'Claude', icon: ClaudeIcon },
      { label: 'Gemini', icon: GeminiIcon },
      { label: 'Google AI Studio', icon: GoogleIcon },
      { label: 'FFmpeg', icon: FfmpegIcon },
    ],
  },
] satisfies { title: string; tools: { label: string; icon?: typeof HtmlIcon }[] }[];

export const workflow = {
  title: 'AI & automation',
  development: [
    { title: 'Read the design', detail: 'Identify layout, states, and responsive behavior.' },
    {
      title: 'Implement with context',
      detail: 'Use Codex and agent skills for repeatable development steps.',
    },
    {
      title: 'Review and verify',
      detail: 'Review code, exercise keyboard and touch layouts, and run the build.',
    },
  ],
  video: [
    { title: 'Script', detail: 'Write the narration.' },
    { title: 'Generate voice', detail: 'Export and listen to the audio.' },
    { title: 'Mark cues', detail: 'Match visuals to the spoken lines.' },
    { title: 'Assemble and review', detail: 'Render with FFmpeg and check timing.' },
  ],
} as const;
