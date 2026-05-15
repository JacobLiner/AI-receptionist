import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    ...options,
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(new Date(date));
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + '…' : str;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(prefix = ''): string {
  const rand = Math.random().toString(36).slice(2, 9).toUpperCase();
  return prefix ? `${prefix}-${rand}` : rand;
}

export function scoreColor(score: number): string {
  if (score >= 80) return '#00ff88';
  if (score >= 60) return '#ffaa00';
  return '#ff4466';
}

export function statusColor(status: string): { bg: string; text: string; border: string } {
  const map: Record<string, { bg: string; text: string; border: string }> = {
    NEW:       { bg: 'rgba(0,102,255,0.15)',   text: '#4488ff', border: 'rgba(0,102,255,0.3)' },
    QUALIFIED: { bg: 'rgba(0,255,136,0.15)',   text: '#00ff88', border: 'rgba(0,255,136,0.3)' },
    CONTACTED: { bg: 'rgba(255,170,0,0.15)',   text: '#ffaa00', border: 'rgba(255,170,0,0.3)' },
    SCHEDULED: { bg: 'rgba(170,0,255,0.15)',   text: '#cc44ff', border: 'rgba(170,0,255,0.3)' },
    CLOSED:    { bg: 'rgba(0,255,136,0.1)',    text: '#00cc66', border: 'rgba(0,255,136,0.2)' },
    LOST:      { bg: 'rgba(255,68,102,0.15)',  text: '#ff4466', border: 'rgba(255,68,102,0.3)' },
    ACTIVE:    { bg: 'rgba(0,255,136,0.15)',   text: '#00ff88', border: 'rgba(0,255,136,0.3)' },
    RESOLVED:  { bg: 'rgba(136,136,170,0.15)', text: '#8888aa', border: 'rgba(136,136,170,0.3)' },
    ESCALATED: { bg: 'rgba(255,68,102,0.15)',  text: '#ff4466', border: 'rgba(255,68,102,0.3)' },
  };
  return map[status] ?? { bg: 'rgba(136,136,170,0.15)', text: '#8888aa', border: 'rgba(136,136,170,0.3)' };
}

export function relativeTime(date: string | Date): string {
  const now = Date.now();
  const then = new Date(date).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
