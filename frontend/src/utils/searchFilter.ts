/**
 * Advanced Search and Filter Utilities
 */

export interface SearchOptions {
  query: string
  fields: string[]
  caseSensitive?: boolean
}

export interface FilterOptions {
  field: string
  operator: 'equals' | 'contains' | 'gt' | 'lt' | 'gte' | 'lte' | 'between' | 'in'
  value: any
}

export class SearchFilter {
  /**
   * Search items by query across multiple fields
   */
  static search<T extends Record<string, any>>(
    items: T[],
    options: SearchOptions
  ): T[] {
    if (!options.query || !options.query.trim()) {
      return items
    }

    const query = options.caseSensitive
      ? options.query
      : options.query.toLowerCase()

    return items.filter((item) => {
      return options.fields.some((field) => {
        const value = this.getNestedValue(item, field)
        if (value === null || value === undefined) return false

        const strValue = String(value)
        const compareValue = options.caseSensitive
          ? strValue
          : strValue.toLowerCase()

        return compareValue.includes(query)
      })
    })
  }

  /**
   * Filter items by criteria
   */
  static filter<T extends Record<string, any>>(
    items: T[],
    filters: FilterOptions[]
  ): T[] {
    if (!filters || filters.length === 0) {
      return items
    }

    return items.filter((item) => {
      return filters.every((filter) => {
        const value = this.getNestedValue(item, filter.field)
        return this.compareValues(value, filter.operator, filter.value)
      })
    })
  }

  /**
   * Combined search and filter
   */
  static searchAndFilter<T extends Record<string, any>>(
    items: T[],
    searchOptions?: SearchOptions,
    filterOptions?: FilterOptions[]
  ): T[] {
    let result = items

    if (searchOptions) {
      result = this.search(result, searchOptions)
    }

    if (filterOptions && filterOptions.length > 0) {
      result = this.filter(result, filterOptions)
    }

    return result
  }

  /**
   * Get nested object value by dot notation path
   */
  private static getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj)
  }

  /**
   * Compare values based on operator
   */
  private static compareValues(
    value: any,
    operator: string,
    compareValue: any
  ): boolean {
    switch (operator) {
      case 'equals':
        return value === compareValue
      case 'contains':
        return String(value).includes(String(compareValue))
      case 'gt':
        return Number(value) > Number(compareValue)
      case 'lt':
        return Number(value) < Number(compareValue)
      case 'gte':
        return Number(value) >= Number(compareValue)
      case 'lte':
        return Number(value) <= Number(compareValue)
      case 'between':
        return (
          Number(value) >= compareValue.min &&
          Number(value) <= compareValue.max
        )
      case 'in':
        return Array.isArray(compareValue) && compareValue.includes(value)
      default:
        return true
    }
  }
}

/**
 * Date range filter helper
 */
export function getDateRange(
  period: 'today' | 'week' | 'month' | 'year'
): { start: Date; end: Date } {
  const end = new Date()
  const start = new Date()

  switch (period) {
    case 'today':
      start.setHours(0, 0, 0, 0)
      end.setHours(23, 59, 59, 999)
      break
    case 'week':
      start.setDate(start.getDate() - 7)
      break
    case 'month':
      start.setMonth(start.getMonth() - 1)
      break
    case 'year':
      start.setFullYear(start.getFullYear() - 1)
      break
  }

  return { start, end }
}
