const CACHE_EXPIRY_TIME = 1000 * 60 * 5;
const MAX_CACHE_ITEMS = 50;

const cacheStore = new Map();

function setCacheItem(key, value) {
    if (cacheStore.size >= MAX_CACHE_ITEMS) {
        const oldestKey = cacheStore.keys().next().value;
        cacheStore.delete(oldestKey);
    }

    const cacheRecord = {
        value,
        expiryTime: Date.now() + CACHE_EXPIRY_TIME,
    };

    cacheStore.set(key, cacheRecord);
}

function getCacheItem(key) {
    const cacheRecord = cacheStore.get(key);
    
    if (!cacheRecord) {
        return null;
    }

    const isExpired = Date.now() > cacheRecord.expiryTime;
    
    if (isExpired) {
        cacheStore.delete(key);
        return null;
    }

    return cacheRecord.value;
}

module.exports = {
    set: setCacheItem,
    get: getCacheItem
};
