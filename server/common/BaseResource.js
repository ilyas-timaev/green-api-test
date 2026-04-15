class BaseResource {
  constructor(data) {
    this.data = data;
  }

  toJSON() {
    if (Array.isArray(this.data)) {
      return this.data.map((item) => this.format(item));
    }

    return this.format(this.data);
  }

  /**
   * For `{ status, data }` from an upstream HTTP client, wraps into `{ ok, status, data }`.
   * Other values are returned unchanged.
   * @param {unknown} item
   */
  format(item) {
    if (
      item &&
      typeof item === "object" &&
      !Array.isArray(item) &&
      typeof item.status === "number" &&
      "data" in item
    ) {
      const ok = item.status >= 200 && item.status < 300;
      return { ok, status: item.status, data: item.data };
    }
    return item;
  }
}

module.exports = BaseResource;
