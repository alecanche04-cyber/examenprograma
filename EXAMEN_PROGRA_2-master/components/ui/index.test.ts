import { describe, it, expect } from 'vitest'
import * as UI from './index'

describe('shadcn/ui Components', () => {
  it('should have all required components installed', () => {
    expect(UI).toHaveProperty('Button')
    expect(UI).toHaveProperty('Card')
    expect(UI).toHaveProperty('Input')
    expect(UI).toHaveProperty('Select')
    expect(UI).toHaveProperty('Textarea')
    expect(UI).toHaveProperty('Checkbox')
    expect(UI).toHaveProperty('Avatar')
    expect(UI).toHaveProperty('Badge')
    expect(UI).toHaveProperty('Breadcrumb')
    expect(UI).toHaveProperty('Label')
    expect(UI).toHaveProperty('Field')
    expect(UI).toHaveProperty('DropdownMenu')
    expect(UI).toHaveProperty('Tabs')
    expect(UI).toHaveProperty('Pagination')
    expect(UI).toHaveProperty('Table')
    expect(UI).toHaveProperty('Separator')
  })
})
