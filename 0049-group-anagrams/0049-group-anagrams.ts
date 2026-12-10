function groupAnagrams(strs: string[]): string[][] {
    const groups = new Map<string, string[]>();
    for (const s of strs) {
        const key = s.split('').sort().join('');
        if (groups.has(key)) {
            groups.get(key).push(s);
        } else {
            groups.set(key, [s]);
        }
    }

    return [...groups.values()]
};