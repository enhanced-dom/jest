// the layered stylesheet api (see @enhanced-dom/webpack's `layer`): nothing to adopt, no css to render
export const stylesheet = undefined
export const css = ''
export const getCss = () => ''

export default new Proxy({}, { get: (_, prop) => (typeof prop === 'string' ? prop : undefined) }) as Record<string, string>
