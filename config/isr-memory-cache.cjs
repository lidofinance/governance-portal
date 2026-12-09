const FileSystemCache =
  require('next/dist/server/lib/incremental-cache/file-system-cache').default;

// memory only: the stock set() writes every on-demand render to .next/server/pages with no cap
module.exports = class IsrMemoryCache extends FileSystemCache {
  async set(key, data) {
    this.memoryCache?.set(key, { value: data, lastModified: Date.now() });
  }
};
