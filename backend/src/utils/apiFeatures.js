class APIFeatures {
  constructor(query, queryStr) {
    this.query = query
    this.queryStr = queryStr
  }

  filter() {
    if (this.queryStr.status) {
      this.query = this.query.find({ status: this.queryStr.status })
    }
    return this
  }

  sort() {
    if (this.queryStr.sort === "due_date") {
      this.query = this.query.sort({ due_date: 1 })
    }
    return this
  }

  paginate() {
    const page = this.queryStr.page * 1 || 1
    const limit = this.queryStr.limit * 1 || 10
    const skip = (page - 1) * limit
    this.query = this.query.skip(skip).limit(limit)
    return this
  }
}

module.exports = APIFeatures