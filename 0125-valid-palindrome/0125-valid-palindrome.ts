function isPalindrome(s: string): boolean {
    let l = 0;
    let r = s.length - 1;

    while (l < r) {
        if (!isAlphanumeric(s[l])) {
            l++;
        } else if (!isAlphanumeric(s[r])) {
            r--;
        } else if (s[l].toLowerCase() !== s[r].toLowerCase()) {
            return false;
        } else {
            l++;
            r--;
        }
    }

    return true;
};

function isAlphanumeric(s: string): boolean {
    const c = s.toLowerCase().charCodeAt(0);
    return (c >= 97 && c <= 122) || (c >= 48 && c <= 57);
}