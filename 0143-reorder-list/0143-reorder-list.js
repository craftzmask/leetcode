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

    const sentinel = new ListNode();
    curr = sentinel;

    let first = head;
    let second = prev;

    let i = 0;
    while (first|| second) {
        if (!first) {
            curr.next = second;
            break;
        }

        if (!second) {
            curr.next = first;
            break;
        }

        if (i % 2 === 0) {
            curr.next = first;
            first = first.next;
        } else {
            curr.next = second;
            second = second.next;
        }

        curr = curr.next;
        i++;
    }

    return sentinel.next;
};