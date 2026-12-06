/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int ans = 0;

    void count(TreeNode* node, int maxSoFar) {
        if (!node) return;

        if (node->val >= maxSoFar) {
            maxSoFar = node->val;
            ans++;
        }

        count(node->left, maxSoFar);
        count(node->right, maxSoFar);
    }

    int goodNodes(TreeNode* root) {
        count(root, root->val);
        return ans;
    }
};