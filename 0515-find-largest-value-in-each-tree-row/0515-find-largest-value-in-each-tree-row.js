/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var largestValues = function(root) {
    if (!root) return [];

    const ans = [];
    const q = new Queue([root]);
    while (!q.isEmpty()) {
        const level = [];
        const len = q.size();
        for (let i = 0; i < len; i++) {
            const node = q.dequeue();
            level.push(node.val);

            if (node.left) {
                q.enqueue(node.left);
            }

            if (node.right) {
                q.enqueue(node.right);
            }
        }
        ans.push(Math.max(...level));
    }
    return ans;
};