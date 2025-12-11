export interface TreeNode {
  type: 'file' | 'directory' | 'root';
  name?: string;
  children?: TreeNode[];
  comment?: string;
  modifiers?: string[];
}
