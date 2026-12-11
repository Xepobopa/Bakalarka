import type { TabId } from '../types';

export interface LessonStage {
  title: string;
  minutes: number;
  teacher: string;
  students: string;
  outcome: string;
  tabs: TabId[];
}

export interface Lesson {
  stages: LessonStage[];
  difficulties: string[];
  optional: string;
}
