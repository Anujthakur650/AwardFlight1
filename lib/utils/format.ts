import { format, parse, differenceInMinutes } from 'date-fns';

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return format(date, 'HH:mm');
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return format(date, 'MMM d, yyyy');
}

export function formatPoints(points: number): string {
  return points.toLocaleString();
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function calculateLayover(arrival: string, departure: string): number {
  const arrivalDate = new Date(arrival);
  const departureDate = new Date(departure);
  return differenceInMinutes(departureDate, arrivalDate);
}
