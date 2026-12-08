import { NotImplementedError } from "../extensions/index.js";

export default class BloomFilter {
  constructor(size = 100) {
    this.size = size;
    this.store = this.createStore(size);
  }

  insert(item) {
    const hashValues = this.getHashValues(item);

    hashValues.forEach((index) => {
      this.store.setValue(index);
    });
  }

  mayContain(item) {
    const hashValues = this.getHashValues(item);

    return hashValues.every((index) => {
      return this.store.getValue(index);
    });
  }

  createStore(size) {
    const storage = new Uint8Array(size);

    return {
      getValue(index) {
        return storage[index] === 1;
      },

      setValue(index) {
        storage[index] = 1;
      },
    };
  }

  hash1(item) {
    let hash = 0;

    for (let i = 0; i < item.length; i += 1) {
      hash = hash * 33 + item.charCodeAt(i);
      hash = hash & hash;
    }

    return Math.abs(hash) % this.size;
  }

  hash2(item) {
    let hash = 5381;

    for (let i = 0; i < item.length; i += 1) {
      hash = hash * 33 + item.charCodeAt(i);
      hash = hash & hash;
    }

    return Math.abs(hash) % this.size;
  }

  hash3(item) {
    let hash = 0;

    for (let i = 0; i < item.length; i += 1) {
      hash = hash * 31 + item.charCodeAt(i);
      hash = hash & hash;
    }

    return Math.abs(hash) % this.size;
  }

  getHashValues(item) {
    return [
      this.hash1(item),
      this.hash2(item),
      this.hash3(item),
    ];
  }
}