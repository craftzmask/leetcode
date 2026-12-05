/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function goodNodes(root: TreeNode | null): number {
  let ans = 0;

  const count = (node: TreeNode | null, maxSoFar: number): void => {
    if (!node) return;

    if (node.val >= maxSoFar) {
        maxSoFar = node.val;
        ans++;
    }

    count(node.left, maxSoFar);
    count(node.right, maxSoFar);
  }

  count(root, -Infinity);

  return ans;
};