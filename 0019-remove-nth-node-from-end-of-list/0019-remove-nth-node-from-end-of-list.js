/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function(head, n) {
    const sentinel = new ListNode(-1, head);
    
    let fast = sentinel;
    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }

    let slow = sentinel;
    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }

    slow.next = slow.next.next;

    return sentinel.next;
};