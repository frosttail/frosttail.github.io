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
  bio: 'I build responsive interfaces, connect them to content systems, and use AI to make repeatable work easier to run and review.',
} as const;

export const navigation = [
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Lab', id: 'lab' },
  { label: 'Contact', id: 'contact' },
] as const;

export const expertise = [
  {
    title: 'Frontend engineering',
    description:
      'Responsive layouts, reusable components, and interactions that work with a keyboard or a touch screen.',
  },
  {
    title: 'CMS integration',
    description: 'Connecting structured content to the templates and components that display it.',
  },
  {
    title: 'AI-assisted development',
    description:
      'Using Codex to iterate on implementation and review, with explicit checks before shipping.',
  },
] as const;

export const projects = {
  video: {
    title: 'Video Workflow',
    type: 'Interactive guide · Thai',
    description:
      'A hands-on guide from script to final edit, with playable audio, a line-by-line cue exercise, and copyable commands.',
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
      'A static portfolio with reusable Astro components, a responsive illustrated identity, and a GitHub Actions workflow for GitHub Pages.',
    role: 'Owner and creative direction',
    stack: ['Astro', 'TypeScript', 'GitHub Actions'],
    url: 'https://github.com/frosttail/frosttail.github.io',
    action: 'View the repository',
  },
} as const;

export const experience = [
  {
    title: 'Frontend & CMS development',
    description:
      'My full-stack practice centers on building responsive pages from reusable UI and integrating content into page templates.',
  },
  {
    title: 'Interactive guides & static delivery',
    description:
      'I built the Video Workflow guide end to end. On Frosttail, I define the design direction and review the responsive layout, accessibility, and GitHub Pages release.',
  },
] as const;

export const skillGroups = [
  {
    title: 'Frontend',
    tools: [
      { label: 'HTML', icon: HtmlIcon },
      { label: 'CSS', icon: CssIcon },
      { label: 'JavaScript' },
      { label: 'TypeScript', icon: TypeScriptIcon },
      { label: 'Astro', icon: AstroIcon },
    ],
  },
  {
    title: 'Content & UI',
    tools: [
      { label: 'CMS integration' },
      { label: 'Reusable components' },
      { label: 'Responsive UI' },
    ],
  },
  {
    title: 'Development & delivery',
    tools: [
      { label: 'Git' },
      { label: 'GitHub' },
      { label: 'GitHub Actions' },
      { label: 'GitHub Pages' },
    ],
  },
  {
    title: 'AI & media workflows',
    tools: [
      { label: 'Codex' },
      { label: 'Google AI Studio' },
      { label: 'FFmpeg', icon: FfmpegIcon },
    ],
  },
] satisfies { title: string; tools: { label: string; icon?: typeof HtmlIcon }[] }[];

export const lab = {
  title: 'AI & automation',
  description:
    'In Video Workflow, I document how to move from a script to a timed edit using generated voice, explicit cue points, and FFmpeg. Each stage leaves an output you can play back or inspect.',
  steps: ['Script', 'Generate voice', 'Mark cues', 'Assemble & review'],
} as const;
