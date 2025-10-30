export type ChangeType = 'added' | 'removed' | 'modified' | 'unchanged';

export interface DiffNode {
  path: string;
  key: string;
  changeType: ChangeType;
  oldValue?: any;
  newValue?: any;
  children?: DiffNode[];
}

export interface ComparisonResult {
  differences: DiffNode[];
  stats: {
    added: number;
    removed: number;
    modified: number;
    unchanged: number;
  };
}
