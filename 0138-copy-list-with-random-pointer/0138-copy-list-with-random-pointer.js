/**
 * // Definition for a _Node.
 * function _Node(val, next, random) {
 *    this.val = val;
 *    this.next = next;
 *    this.random = random;
 * };
 */

/**
 * @param {_Node} head
 * @return {_Node}
 */
var copyRandomList = function(head) {
    if (!head) return head;

    const copies = new Map();
    
    let curr = head;
    while (curr) {
        copies.set(curr, new _Node(curr.val));
        curr = curr.next;
    }

    curr = head;
    while (curr) {
        const copy = copies.get(curr);
        copy.next = copies.get(curr?.next) ?? null;
        copy.random = copies.get(curr?.random) ?? null;
        curr = curr.next;
    }

    return copies.get(head);
};