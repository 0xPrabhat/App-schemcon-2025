export interface Attendee {
  id: string; // Unique identifier for the attendee (e.g., email)
  abstractId: string;
  name: string;
  email: string;
  college: string;
  avatarUrl: string;
  foodCouponUsed: boolean;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  speaker: string;
  location: string;
  startTime: string;
  endTime: string;
  day: number;
  description: string;
  type: 'keynote' | 'workshop' | 'break' | 'competition';
}

export interface MapPoint {
  id: string;
  name: string;
  type: 'auditorium' | 'food' | 'info' | 'restroom' | 'lab' | 'sports';
  x: number; // percentage
  y: number; // percentage
  description: string;
}