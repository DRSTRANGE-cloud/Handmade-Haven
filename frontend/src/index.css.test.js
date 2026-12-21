import fs from 'fs'
import path from 'path'

test('justified long-form copy keeps its last line left aligned', () => {
  const source = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf8')
  const paragraphRule = source.match(/\.text-justified\s*\{([^}]+)\}/)

  expect(paragraphRule).not.toBeNull()
  expect(paragraphRule[1]).toMatch(/text-align:\s*justify/)
  expect(paragraphRule[1]).toMatch(/text-align-last:\s*left/)
  expect(paragraphRule[1]).toMatch(/text-justify:\s*inter-word/)
  expect(paragraphRule[1]).toMatch(/line-height:\s*1\.65/)
  expect(paragraphRule[1]).toMatch(/overflow-wrap:\s*break-word/)
  expect(paragraphRule[1]).toMatch(/hyphens:\s*auto/)
  expect(source).not.toMatch(/main p:not\(\.blog-date\)/)
})

test('loading images and skeletons respect reduced motion', () => {
  const source = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf8')
  expect(source).toMatch(/prefers-reduced-motion:\s*reduce/)
  expect(source).toMatch(/\.loading-image-frame[\s\S]*?aspect-ratio|aspect-ratio/)
})

test('featured carousel uses a stacked layout with a round transparent image frame', () => {
  const source = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf8')
  expect(source).toMatch(/\.carousel \.carousel_in\s*\{[^}]*display:\s*flex;[^}]*flex-direction:\s*column;[^}]*width:\s*100%;/)
  expect(source).toMatch(/\.carousel \.loading-image-frame\s*\{[^}]*overflow:\s*hidden;[^}]*border-radius:\s*50%;[^}]*background:\s*transparent;/)
  expect(source).toMatch(/\.home-slider-bg \.carousel-indicators\s*\{[^}]*list-style:\s*none;/)
  expect(source).not.toMatch(/\.carousel-caption\s*\{/)
})

test('product grid uses auto-fill so single search results do not stretch full width', () => {
  const source = fs.readFileSync(path.resolve(__dirname, 'index.css'), 'utf8')
  expect(source).toMatch(/\.responsive-product-grid\s*\{[^}]*auto-fill/)
  expect(source).not.toMatch(/\.responsive-product-grid\s*\{[^}]*auto-fit/)
})
