/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    const sentinel = new ListNode();

    let curr = sentinel;
    while (list1 || list2) {
        if (!list1) {
            curr.next = list2;
            break;
        }
        
        if (!list2) {
            curr.next = list1;
            break;
        }

        if (list1.val < list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
    
        curr = curr.next;
    }

    return sentinel.next;
};