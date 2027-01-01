/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) {
    let prev = null;
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }

    if (!prev) return head;

    prev.next = null; 

    prev = null;
    let curr = slow;
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    let first = head;
    let second = prev;

    while (first || second) {
        if (!first) {
            curr.next = second;
            break;
        }

        if (!second) {
            curr.next = first;
            break;
        }

        const firstNext = first.next;
        const secondNext = second.next;

        first.next = second;
        if (!firstNext) {
            return head;
        }

        second.next = firstNext;
        first = firstNext;
        second = secondNext;
    }

    return head;
};