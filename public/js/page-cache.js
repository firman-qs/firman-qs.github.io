((scope) => {
  class PageCache {
    constructor(limit = 8, dispose = () => {}) {this.limit = limit;this.dispose = dispose;this.entries = new Map();}
    get(key) {
      const value = this.entries.get(key);
      if (value) {this.entries.delete(key);this.entries.set(key, value);}
      return value;
    }
    set(key, value) {
      const old = this.entries.get(key);
      if (old && old !== value) this.dispose(old);
      this.entries.delete(key);this.entries.set(key, value);
      while (this.entries.size > this.limit) {
        const oldest = this.entries.keys().next().value;
        this.dispose(this.entries.get(oldest));this.entries.delete(oldest);
      }
    }
    retain(key) {
      for (const [name, value] of this.entries) {
        if (name !== key) {this.dispose(value);this.entries.delete(name);}
      }
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = PageCache;
  else scope.NotebookPageCache = PageCache;
})(globalThis);
