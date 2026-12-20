export interface Blogs {
  id: number;
  title: string;
  description: string;
  tag: string;
  date: Date;
}

export interface BlogContent {
  id: number;
  title: string;
  tag: string;
  date: Date;
  content: string | null;
}
