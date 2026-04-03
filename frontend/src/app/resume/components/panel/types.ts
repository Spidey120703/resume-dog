export interface ResumeItemProps<T> {
  item: T;
  onChange: <K extends keyof T>(prop: K, value: T[K]) => void;
}

export interface ResumeMeta {
  title: string;
  avatar: string;
  enabled: boolean;
}
