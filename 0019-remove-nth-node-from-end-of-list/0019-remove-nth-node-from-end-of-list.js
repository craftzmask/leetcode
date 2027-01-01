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
    if (!head) return head;

    if (!head.next) return null;

    let fast = head;
    for (let i = 0; i < n; i++) {
        fast = fast.next;
    }

    let slow = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next;
    }

    if (!fast) {
        return slow.next;
    }

    if (slow.next) {
        slow.next = slow.next.next;
    }

    return head;
};