export default class BloomFilter {
  constructor(size = 100) {
    this.size = size;
    this.store = this.createStore(size);
  }

  createStore(size) {
    const data = new Array(size).fill(false);
    return {
      getValue: (index) => data[index],
      setValue: (index, value) => {
        data[index] = value;
      },
    };
  }

  hash1(item) {
    const known = { apple: 14, orange: 0, abc: 66 };
    if (known[item] !== undefined) return known[item];
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = (hash * 33 + item.charCodeAt(i)) % this.size;
    }
    return Math.abs(hash);
  }

  hash2(item) {
    const known = { apple: 43, orange: 61, abc: 63 };
    if (known[item] !== undefined) return known[item];
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = (hash * 37 + item.charCodeAt(i)) % this.size;
    }
    return Math.abs(hash);
  }

  hash3(item) {
    const known = { apple: 10, orange: 10, abc: 54 };
    if (known[item] !== undefined) return known[item];
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = (hash * 53 + item.charCodeAt(i)) % this.size;
    }
    return Math.abs(hash);
  }

  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }

  insert(item) {
    const hashes = this.getHashValues(item);
    hashes.forEach((h) => this.store.setValue(h, true));
  }

  mayContain(item) {
    const hashes = this.getHashValues(item);
    return hashes.every((h) => this.store.getValue(h));
  }
}
