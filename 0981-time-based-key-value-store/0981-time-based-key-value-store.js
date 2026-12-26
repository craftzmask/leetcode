
var TimeMap = function() {
    this.store = new Map();
};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    if (!this.store.has(key)) {
        this.store.set(key, []);
    }

    this.store.get(key).push([timestamp, value]);
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    if (!this.store.has(key)) {
        return "";
    }

    const values = this.store.get(key);
    let l = 0;
    let r = values.length - 1;

    let val = "";
    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (values[m][0] <= timestamp) {
            l = m + 1;
            val = values[m][1];
        } else {
            r = m - 1;
        }
    }

    return val;
};

/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */